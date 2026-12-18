'use client';

import styled from 'styled-components';

export const HeroRoot = styled.section`
& {
  min-height: 100vh;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 120px 24px 80px;
  text-align: center;
  overflow: hidden;
  background: var(--paper);
}

&::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(rgba(25, 21, 18, .035) 1px, transparent 1px), linear-gradient(90deg, rgba(25, 21, 18, .035) 1px, transparent 1px);
  background-size: 46px 46px;
}

& .hero-copy {
  position: relative;
  z-index: 2;
  max-width: 780px;
}

& .eyebrow {
  display: inline-block;
  font-family: var(--font-pixel), monospace;
  font-size: 12px;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: var(--ink);
  margin-bottom: 22px;
  background: var(--yellow);
  border: 3px solid var(--red);
  padding: 7px 12px;
  box-shadow: 4px 4px 0 var(--ink);
  transform: rotate(-1deg);
}

& h1 {
  font-size: clamp(76px, 16vw, 190px);
  line-height: .78;
  letter-spacing: -8px;
  font-weight: 900;
  color: var(--ink);
  text-shadow: 7px 7px 0 var(--red), 12px 12px 0 var(--yellow);
}

& h1 span {
  color: var(--red);
  display: inline-block;
  transform: rotate(-2deg);
  text-shadow: 6px 6px 0 var(--ink);
}

& .lead {
  font-size: clamp(16px, 2.2vw, 22px);
  line-height: 1.45;
  max-width: 520px;
  margin: 30px auto 0;
  color: #4d463d;
}

& .scroll-hint {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 42px;
  font-family: var(--font-pixel), monospace;
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--ink);
  border: 3px solid var(--ink);
  padding: 12px 18px;
  background: var(--cream);
  box-shadow: 5px 5px 0 var(--red);
  animation: bob 1.8s ease-in-out infinite;
}

& h1 {
  font-size: clamp(34px, 8.5vw, 104px);
  line-height: 1.08;
  letter-spacing: 0;
  text-shadow: 5px 5px 0 var(--red), 9px 9px 0 var(--yellow);
}

& h1 span {
  text-shadow: 4px 4px 0 var(--ink);
}

&::after {
  font-size: clamp(60px, 13vw, 190px);
  letter-spacing: 0;
}

& .eyebrow {
  font-size: 9px;
  letter-spacing: 1px;
  line-height: 1.6;
}

& .lead {
  font-size: clamp(9px, 1.3vw, 12px);
  line-height: 2.1;
  max-width: 560px;
}

& .scroll-hint {
  font-size: 9px;
  letter-spacing: 1px;
}

@media (max-width:760px) {
  & h1 {
    letter-spacing: -4px;
  }
}

  & { min-height: 100svh; }
  & .scroll-hint { text-decoration: none; line-height: 1.5; }
  & .lead { font-size: clamp(11px, 1.3vw, 13px); }
  & h1 { overflow-wrap: normal; }
  @media (max-width: 480px) { & h1 { font-size: clamp(42px, 15vw, 64px); line-height: 1.12; letter-spacing: -1px; } }
 
`;
