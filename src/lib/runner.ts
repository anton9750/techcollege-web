/* ------------------------------------------------------------------ */
/* Sandboxed code execution helpers.                                    */
/* User code NEVER runs in the app document — it runs in a hidden,     */
/* `sandbox="allow-scripts"` iframe and reports back via postMessage.  */
/* ------------------------------------------------------------------ */

export interface RunResult {
  logs: string;
  error: string | null;
}

let runSeq = 0;

export function runJS(code: string, timeoutMs = 4000): Promise<RunResult> {
  return new Promise<RunResult>((resolve) => {
    const token = `fnrun${++runSeq}-${Math.random().toString(36).slice(2, 7)}`;
    const iframe = document.createElement('iframe');
    iframe.style.cssText = 'position:absolute;width:0;height:0;border:0;visibility:hidden';
    iframe.setAttribute('sandbox', 'allow-scripts');
    document.body.appendChild(iframe);

    let done = false;
    const finish = (result: RunResult): void => {
      if (done) return;
      done = true;
      window.removeEventListener('message', onMsg);
      try {
        iframe.remove();
      } catch {
        /* already removed */
      }
      resolve(result);
    };
    const onMsg = (e: MessageEvent): void => {
      const data = e.data as { token?: string; logs?: string; error?: string | null } | null;
      if (!data || data.token !== token) return;
      finish({ logs: data.logs ?? '', error: data.error ?? null });
    };
    window.addEventListener('message', onMsg);
    window.setTimeout(() => {
      finish({ logs: '', error: 'Timed out after 4 seconds (possible infinite loop).' });
    }, timeoutMs);

    const closeScript = '</' + 'script>';
    const harness =
      '<!doctype html><meta charset=utf-8><script>' +
      `var __logs=[];var __token=${JSON.stringify(token)};` +
      "['log','warn','error'].forEach(function(k){ var orig=console[k]; console[k]=function(){ try{ __logs.push(Array.prototype.map.call(arguments,function(a){ try{ return typeof a==='object' ? JSON.stringify(a) : String(a); }catch(e){ return String(a);} }).join(' ')); }catch(e){} };});" +
      "window.onerror=function(m){ window.parent.postMessage({token:__token,logs:__logs.join('\\n'),error:String(m)},'*'); };" +
      "try{ (async function(){\n" +
      code.replace(/<\/script>/gi, '<\\/script>') +
      "\n})().then(function(){ window.parent.postMessage({token:__token,logs:__logs.join('\\n'),error:null},'*'); }).catch(function(err){ window.parent.postMessage({token:__token,logs:__logs.join('\\n'),error:String(err && err.message || err)},'*'); }); }catch(err){ window.parent.postMessage({token:__token,logs:__logs.join('\\n'),error:String(err && err.message || err)},'*'); }" +
      closeScript;
    try {
      iframe.srcdoc = harness;
    } catch (e) {
      finish({ logs: '', error: String(e) });
    }
  });
}

/** Wraps a body fragment (HTML/JS playground output) in a minimal document. */
export function htmlDoc(body: string): string {
  return (
    '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<style>body{font-family:system-ui,sans-serif;margin:16px;color:#111827;background:#fff;line-height:1.5}*{box-sizing:border-box}</style></head><body>' +
    body +
    '</body></html>'
  );
}

/* --------------------------- script loading --------------------------- */

const scriptCache: Record<string, Promise<boolean> | undefined> = {};

export function loadScript(url: string): Promise<boolean> {
  if (url in scriptCache) return scriptCache[url]!;
  scriptCache[url] = new Promise<boolean>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = url;
    s.async = true;
    s.onload = () => resolve(true);
    s.onerror = () => reject(new Error(`Could not load ${url}`));
    document.head.appendChild(s);
  });
  return scriptCache[url];
}

/* ------------------------------ TypeScript ------------------------------ */

interface TranspileModuleResult {
  outputText: string;
}
interface TypeScriptModule {
  transpileModule(code: string, opts: { compilerOptions: Record<string, unknown> }): TranspileModuleResult;
  ScriptTarget: { ES2022: unknown };
  ModuleKind: { ESNext: unknown };
}

let tsModule: TypeScriptModule | null = null;

export async function loadTS(): Promise<TypeScriptModule> {
  if (tsModule) return tsModule;
  const url = 'https://esm.sh/typescript@5.5.4';
  const mod = (await import(/* @vite-ignore */ url)) as { default?: TypeScriptModule } & TypeScriptModule;
  tsModule = mod.default ?? mod;
  return tsModule;
}

export async function transpileTS(code: string): Promise<string> {
  const ts = await loadTS();
  const out = ts.transpileModule(code, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  });
  return out.outputText;
}

/* --------------------------------- React --------------------------------- */

interface BabelLike {
  transform(code: string, options: Record<string, unknown>): { code: string };
}

export async function loadBabel(): Promise<BabelLike> {
  await loadScript('https://cdn.jsdelivr.net/npm/@babel/standalone@7.26.4/babel.min.js');
  return (window as unknown as { Babel: BabelLike }).Babel;
}

/**
 * Builds the sandboxed React preview document: the (already Babel-transformed)
 * user code runs with React 18 loaded from CDN import maps.
 */
export function reactPreviewDoc(jsxCode: string, cssCode: string, transformError: string | null): string {
  const closeScript = '</' + 'script>';
  const userJs = transformError ? '' : jsxCode;
  return (
    "<!doctype html><html><head><meta charset=utf-8><meta name=viewport content='width=device-width, initial-scale=1'>" +
    '<style>body{font-family:system-ui,sans-serif;margin:16px;color:#111827;background:#fff;line-height:1.5}*{box-sizing:border-box}</style>' +
    (cssCode ? `<style>${cssCode.replace(/<\/style>/gi, '<\\/style>')}</style>` : '') +
    '<script type="importmap">{"imports":{"react":"https://esm.sh/react@18.3.1","react-dom":"https://esm.sh/react-dom@18.3.1","react-dom/client":"https://esm.sh/react-dom@18.3.1/client"}}' +
    closeScript +
    '</head><body><div id="root">' +
    (transformError ? '' : 'Loading React…') +
    '</div>' +
    '<script type="module">' +
    "import React from 'react';\nimport { createRoot } from 'react-dom/client';\n" +
    'const { useState, useEffect, useRef, useContext, useMemo, useCallback, useReducer, createContext } = React;\n' +
    "window.addEventListener('error', function(e){ document.getElementById('root').innerHTML = '<pre style=\"color:#b91c1c;white-space:pre-wrap\">' + String(e.message||e.error) + '</pre>'; });\n" +
    (transformError
      ? `document.getElementById('root').innerHTML = '<pre style="color:#b91c1c;white-space:pre-wrap">Transform error: ${transformError.replace(/</g, '&lt;')}</pre>';\n`
      : `${userJs}\ntry { createRoot(document.getElementById('root')).render(React.createElement(App)); } catch(e) { document.getElementById('root').innerHTML = '<pre style="color:#b91c1c;white-space:pre-wrap">' + String(e && e.message || e) + '</pre>'; }\n`) +
    closeScript +
    '</body></html>'
  );
}

/* ---------------------------------- SCSS ---------------------------------- */

interface SassModule {
  compileString(source: string): { css: string };
}

export async function compileSCSS(source: string): Promise<string> {
  const url = 'https://esm.sh/sass@1.77.8?bundle';
  const sass = (await import(/* @vite-ignore */ url)) as SassModule;
  return sass.compileString(source).css;
}
