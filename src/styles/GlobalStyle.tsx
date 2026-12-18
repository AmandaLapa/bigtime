'use client';

import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
:root {
  --red: #d62300;
  --yellow: #ffc300;
  --cream: #fff8e6;
  --ink: #17130f;
  --paper: #e7e3d8;
  --layer-crt: 40;
  --layer-story: 50;
  --crt-scanlines: repeating-linear-gradient(to bottom, rgba(0, 0, 0, 0) 0 2px, rgba(0, 0, 0, .09) 3px 4px);
  --crt-grain: url("data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.92' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E");
  --crt-grain-opacity: .18;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0
}

html {
  scroll-behavior: smooth
}

body {
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-pixel), monospace;
  overflow-x: hidden
}

body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: var(--layer-crt);
  pointer-events: none;
  background: var(--crt-scanlines);
  mix-blend-mode: multiply;
  opacity: .65
}

body::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: var(--layer-crt);
  pointer-events: none;
  opacity: var(--crt-grain-opacity);
  background-image: var(--crt-grain);
}


@keyframes marquee {
  to {
  transform: translateX(-50%)
  }
}

@keyframes bob {
  50% {
  transform: translateY(6px)
  }
}

@keyframes blink {
  50% {
  opacity: .2
  }
}

  html { scroll-padding-top: 52px; }
  body { overflow-x: clip; }
  a:focus-visible, button:focus-visible { outline: 3px solid var(--red); outline-offset: 4px; }
  .sr-only {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
  }
  .skip-link {
    position: fixed; z-index: 10001; top: 8px; left: 8px; padding: 12px;
    background: var(--yellow); color: var(--ink); border: 2px solid var(--ink);
    font-size: 11px; transform: translateY(-150%);
  }
  .skip-link:focus { transform: translateY(0); }
  @media (max-width: 760px) { :root { --crt-grain-opacity: .08; } }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
  }

`;
