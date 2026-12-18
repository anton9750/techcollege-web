import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    background: ${({ theme }) => theme.bg};
    color: ${({ theme }) => theme.text};
    font-family: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    font-size: 15px;
    line-height: 1.55;
    text-align: left;
  }

  a { color: ${({ theme }) => theme.blue}; }
  button { font-family: inherit; }
  input, select, textarea { font-family: inherit; }

  ::-webkit-scrollbar { width: 9px; height: 9px; }
  ::-webkit-scrollbar-thumb { background: #2B3D52; border-radius: 99px; }
  ::-webkit-scrollbar-track { background: transparent; }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.purple};
    outline-offset: 2px;
    border-radius: 6px;
  }

  /* syntax-highlight token colours (produced by lib/utils.highlightCode) */
  .tok-k { color: #C4B5FD; }
  .tok-s { color: #86EFAC; }
  .tok-n { color: #FCA5A5; }
  .tok-c { color: #64748B; font-style: italic; }
  .tok-f { color: #7DD3FC; }
  .tok-t { color: #FCD34D; }

  @keyframes slidein {
    from { transform: translateX(40px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes pop {
    0% { transform: scale(.7); }
    60% { transform: scale(1.08); }
    100% { transform: scale(1); }
  }
  @keyframes floatup {
    from { transform: translateY(0); opacity: 1; }
    to { transform: translateY(-70px); opacity: 0; }
  }
  @keyframes pulse-dot {
    0%, 100% { opacity: 1; }
    50% { opacity: .35; }
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: .01ms !important;
      transition-duration: .01ms !important;
    }
    html { scroll-behavior: auto; }
  }
`;
