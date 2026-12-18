import { useMemo, useRef, useState, type ReactNode } from 'react';
import styled, { css } from 'styled-components';
import { highlightCode } from '../lib/utils';

/* ------------------------------- layout ------------------------------- */

export const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

export const Spread = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

export const Grid = styled.div<{ $min?: string; $cols?: string }>`
  display: grid;
  gap: 16px;
  grid-template-columns: ${({ $cols, $min }) => $cols ?? `repeat(auto-fit, minmax(${$min ?? '300px'}, 1fr))`};
`;

export const Stack = styled.div<{ $gap?: string }>`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap }) => $gap ?? '16px'};
`;

export const PageTitle = styled.h1`
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 4px 0 4px;

  @media (max-width: 900px) {
    font-size: 23px;
  }
`;

export const PageSub = styled.p`
  color: ${({ theme }) => theme.muted};
  margin: 0 0 20px;
  max-width: 760px;
`;

export const Muted = styled.span`
  color: ${({ theme }) => theme.muted};
`;

export const Small = styled.span`
  font-size: 12.5px;
  color: ${({ theme }) => theme.muted};
`;

export const Tiny = styled.span`
  font-size: 11.5px;
  color: ${({ theme }) => theme.muted2};
`;

export const Kbd = styled.span`
  background: ${({ theme }) => theme.card2};
  border: 1px solid ${({ theme }) => theme.border};
  border-bottom-width: 2px;
  border-radius: 6px;
  padding: 1px 7px;
  font-size: 12px;
  font-family: ui-monospace, monospace;
`;

/* -------------------------------- card -------------------------------- */

export const Card = styled.section<{ $pad?: string }>`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 14px;
  padding: ${({ $pad }) => $pad ?? '18px'};
  transition: border-color 0.18s ease;

  &:hover {
    border-color: ${({ theme }) => theme.borderHover};
  }

  h3 {
    margin: 0 0 6px;
    font-size: 16px;
  }
`;

/* ------------------------------- buttons ------------------------------ */

export type ButtonVariant = 'primary' | 'green' | 'blue' | 'amber' | 'red' | 'ghost';

const buttonCss = css<{ $variant?: ButtonVariant; $small?: boolean }>`
  font-family: inherit;
  cursor: pointer;
  border: none;
  border-radius: ${({ $small }) => ($small ? '8px' : '10px')};
  padding: ${({ $small }) => ($small ? '6px 12px' : '10px 18px')};
  font-weight: 700;
  font-size: ${({ $small }) => ($small ? '12.5px' : '14px')};
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  transition: filter 0.15s ease, transform 0.15s ease;
  background: ${({ $variant, theme }) =>
    $variant === 'green'
      ? theme.greenDark
      : $variant === 'blue'
        ? '#0284C7'
        : $variant === 'amber'
          ? '#D97706'
          : $variant === 'red'
            ? '#DC2626'
            : $variant === 'ghost'
              ? 'transparent'
              : theme.purple};
  color: ${({ $variant, theme }) => ($variant === 'ghost' ? theme.text : '#fff')};
  border: ${({ $variant, theme }) => ($variant === 'ghost' ? `1px solid ${theme.border}` : 'none')};

  &:hover:not(:disabled) {
    filter: brightness(1.15);
    transform: translateY(-1px);
  }
  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    transform: none;
  }
`;

export const Button = styled.button<{ $variant?: ButtonVariant; $small?: boolean }>`
  ${buttonCss}
`;

export const LinkButton = styled.a<{ $variant?: ButtonVariant; $small?: boolean }>`
  ${buttonCss}
`;

/* -------------------------------- chips ------------------------------- */

export type ChipTone = 'default' | 'purple' | 'green' | 'blue' | 'amber';

export const Chip = styled.span<{ $tone?: ChipTone }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-radius: 99px;
  padding: 3px 11px;
  font-size: 12px;
  font-weight: 600;
  background: ${({ theme, $tone }) =>
    $tone === 'purple'
      ? '#2E2156'
      : $tone === 'green'
        ? '#052E16'
        : $tone === 'blue'
          ? '#082F49'
          : $tone === 'amber'
            ? '#451A03'
            : theme.card2};
  color: ${({ theme, $tone }) =>
    $tone === 'purple'
      ? '#DDD6FE'
      : $tone === 'green'
        ? '#BBF7D0'
        : $tone === 'blue'
          ? '#BAE6FD'
          : $tone === 'amber'
            ? '#FDE68A'
            : theme.muted};
  ${({ $tone, theme }) => $tone === 'purple' && `border: 1px solid #4C3A8A;`}
  ${({ $tone, theme }) => $tone === 'green' && `border: 1px solid #166534;`}
  ${({ $tone, theme }) => $tone === 'blue' && `border: 1px solid #075985;`}
  ${({ $tone, theme }) => $tone === 'amber' && `border: 1px solid #92400E;`}
  ${({ $tone, theme }) => $tone === 'default' && `border: 1px solid ${theme.border};`}
`;

/* ------------------------------ progress ------------------------------ */

const BarTrack = styled.div`
  height: 9px;
  background: ${({ theme }) => theme.bg2};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 99px;
  overflow: hidden;
`;

const BarFill = styled.div<{ $pct: number; $tone?: 'green' | 'amber' }>`
  display: block;
  height: 100%;
  width: ${({ $pct }) => `${Math.max(0, Math.min(100, $pct))}%`};
  border-radius: 99px;
  transition: width 0.6s ease;
  background: ${({ theme, $tone }) =>
    $tone === 'green'
      ? 'linear-gradient(90deg,#16A34A,#22C55E)'
      : $tone === 'amber'
        ? 'linear-gradient(90deg,#D97706,#F59E0B)'
        : 'linear-gradient(90deg,#8B5CF6,#38BDF8)'};
`;

export function ProgressBar({ pct, tone }: { pct: number; tone?: 'green' | 'amber' }): ReactNode {
  return (
    <BarTrack>
      <BarFill $pct={pct} $tone={tone} />
    </BarTrack>
  );
}

/* ------------------------------- inputs ------------------------------- */

const inputCss = css`
  background: ${({ theme }) => theme.bg2};
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text};
  border-radius: 10px;
  padding: 10px 13px;
  font-size: 14px;

  &:focus {
    border-color: ${({ theme }) => theme.purple};
    outline: none;
  }
`;

export const Input = styled.input`
  ${inputCss}
`;

export const Select = styled.select`
  ${inputCss}
`;

export const Textarea = styled.textarea`
  ${inputCss}
  width: 100%;
  resize: vertical;
`;

export const FieldLabel = styled.label`
  display: block;
  font-size: 12.5px;
  font-weight: 700;
  color: ${({ theme }) => theme.muted};
  margin: 0 0 6px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

/* ------------------------------ code block ----------------------------- */

const CodeShell = styled.div`
  position: relative;
  background: ${({ theme }) => theme.codeBg};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
  overflow: hidden;
  margin: 12px 0;
`;

const CodePre = styled.pre`
  margin: 0;
  padding: 32px 16px 14px;
  overflow-x: auto;
  font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 13px;
  line-height: 1.65;
  color: #e2e8f0;
`;

const CopyBtn = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  background: #1e293b;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 8px;
  padding: 5px 10px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  z-index: 1;

  &:hover {
    background: #334155;
    color: #fff;
  }
`;

const SaveBtn = styled(CopyBtn)`
  right: 70px;
`;

const LangTag = styled.span`
  position: absolute;
  top: 10px;
  left: 12px;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #64748b;
  text-transform: uppercase;
`;

export interface CodeBlockProps {
  code: string;
  lang?: string;
  /** When provided, a "Save snippet" button is shown and calls this. */
  onSaveSnippet?: () => void;
}

export function CodeBlock({ code, lang = 'Code', onSaveSnippet }: CodeBlockProps): ReactNode {
  const html = useMemo(() => highlightCode(code), [code]);
  const [copied, setCopied] = useState(false);

  const copy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <CodeShell>
      <LangTag>{lang}</LangTag>
      <CopyBtn type="button" onClick={() => void copy()}>
        {copied ? 'Copied ✓' : 'Copy'}
      </CopyBtn>
      {onSaveSnippet && (
        <SaveBtn type="button" onClick={onSaveSnippet}>
          Save snippet
        </SaveBtn>
      )}
      <CodePre>
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </CodePre>
    </CodeShell>
  );
}

/* ------------------------------ code editor ----------------------------- */

const EditorWrap = styled.div`
  display: grid;
  grid-template-columns: 44px 1fr;
  background: ${({ theme }) => theme.editorBg};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
  overflow: hidden;
`;

const EditorLines = styled.div`
  padding: 12px 10px 12px 0;
  text-align: right;
  color: #475569;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 13px;
  line-height: 1.6;
  user-select: none;
  overflow: hidden;
  background: #0a111c;
  border-right: 1px solid #1e293b;
  white-space: pre;
`;

const EditorTextarea = styled.textarea`
  border: none;
  background: transparent;
  color: #e2e8f0;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 13px;
  line-height: 1.6;
  padding: 12px 14px;
  resize: vertical;
  min-height: 220px;
  white-space: pre;
  overflow: auto;
  width: 100%;

  &:focus {
    outline: none;
  }
`;

export interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  ariaLabel?: string;
  placeholder?: string;
}

export function CodeEditor({ value, onChange, rows = 12, ariaLabel, placeholder }: CodeEditorProps): ReactNode {
  const linesRef = useRef<HTMLDivElement>(null);
  const lineCount = Math.max(value.split('\n').length, rows);
  const numbers = useMemo(() => Array.from({ length: lineCount }, (_, i) => i + 1).join('\n'), [lineCount]);

  return (
    <EditorWrap>
      <EditorLines ref={linesRef} aria-hidden="true">
        {numbers}
      </EditorLines>
      <EditorTextarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onScroll={(e) => {
          if (linesRef.current) linesRef.current.scrollTop = e.currentTarget.scrollTop;
        }}
        aria-label={ariaLabel}
        placeholder={placeholder}
        spellCheck={false}
      />
    </EditorWrap>
  );
}

/* --------------------------- console / preview --------------------------- */

export const ConsoleBox = styled.div`
  background: ${({ theme }) => theme.editorBg};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
  padding: 12px 16px;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 13px;
  white-space: pre-wrap;
  word-break: break-word;
  min-height: 90px;
  color: #cbd5e1;

  .err {
    color: #fca5a5;
  }
  .ok {
    color: #86efac;
  }
`;

export const PreviewFrame = styled.iframe`
  width: 100%;
  min-height: 360px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
  background: #fff;
`;

/* -------------------------------- callouts ------------------------------- */

export type CalloutTone = 'blue' | 'amber' | 'green' | 'red';

export const Callout = styled.div<{ $tone?: CalloutTone }>`
  border-radius: 12px;
  padding: 14px 16px;
  margin: 14px 0;
  border: 1px solid;
  background: ${({ theme, $tone }) =>
    theme.mode === 'light'
      ? $tone === 'amber'
        ? '#FFFBEB'
        : $tone === 'green'
          ? '#F0FDF4'
          : $tone === 'red'
            ? '#FEF2F2'
            : '#EFF6FF'
      : $tone === 'amber'
        ? '#451A03'
        : $tone === 'green'
          ? '#052E16'
          : $tone === 'red'
            ? '#450A0A'
            : '#082F49'};
  border-color: ${({ theme, $tone }) =>
    theme.mode === 'light'
      ? $tone === 'amber'
        ? '#FDE68A'
        : $tone === 'green'
          ? '#BBF7D0'
          : $tone === 'red'
            ? '#FECACA'
            : '#BFDBFE'
      : $tone === 'amber'
        ? '#92400E'
        : $tone === 'green'
          ? '#166534'
          : $tone === 'red'
            ? '#991B1B'
            : '#075985'};
  color: ${({ theme, $tone }) =>
    theme.mode === 'light'
      ? $tone === 'amber'
        ? '#78350F'
        : $tone === 'green'
          ? '#14532D'
          : $tone === 'red'
            ? '#7F1D1D'
            : '#1E3A5F'
      : $tone === 'amber'
        ? '#FEF3C7'
        : $tone === 'green'
          ? '#DCFCE7'
          : $tone === 'red'
            ? '#FEE2E2'
            : '#E0F2FE'};
`;

/* --------------------------------- tabs ---------------------------------- */

export const Tabs = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 16px;
`;

export const TabButton = styled.button<{ $active?: boolean }>`
  background: ${({ theme, $active }) => ($active ? theme.purple : theme.card)};
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme, $active }) => ($active ? '#fff' : theme.muted)};
  border-radius: 10px;
  padding: 8px 15px;
  font-weight: 700;
  font-size: 13.5px;
  cursor: pointer;
  transition: filter 0.15s ease;

  &:hover {
    filter: brightness(1.15);
  }
`;

/* --------------------------------- misc ---------------------------------- */

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 13.5px;

  th {
    text-align: left;
    color: ${({ theme }) => theme.muted};
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 8px 10px;
    border-bottom: 1px solid ${({ theme }) => theme.border};
  }
  td {
    padding: 9px 10px;
    border-bottom: 1px solid ${({ theme }) => theme.border};
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 44px 20px;
  color: ${({ theme }) => theme.muted};

  .big {
    font-size: 44px;
  }
`;

export const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  background: ${({ theme }) => theme.overlay};
  backdrop-filter: blur(4px);
  z-index: 500;
  display: grid;
  place-items: start center;
  padding: 10vh 16px 16px;
  overflow-y: auto;
`;

export const ModalPanel = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  width: 100%;
  max-height: 80vh;
  overflow: auto;
  box-shadow: ${({ theme }) => theme.shadow};
`;

export const ModalHead = styled.div`
  padding: 14px 18px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  display: flex;
  align-items: center;
  gap: 10px;
  position: sticky;
  top: 0;
  background: ${({ theme }) => theme.card};
  z-index: 2;
`;

export const CheckItem = styled.label<{ $done?: boolean }>`
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 7px 0;
  font-size: 14px;
  cursor: pointer;
  color: ${({ theme, $done }) => ($done ? theme.muted : theme.text)};
  text-decoration: ${({ $done }) => ($done ? 'line-through' : 'none')};

  input {
    margin-top: 3px;
    width: 17px;
    height: 17px;
    accent-color: ${({ theme }) => theme.green};
    flex: none;
  }
`;
