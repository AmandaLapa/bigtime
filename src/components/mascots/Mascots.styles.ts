'use client';

import styled from 'styled-components';

export const MascotsRoot = styled.section`
& {
  padding: 90px 24px 110px;
  background: #d9d5ca;
}

& .mascots-inner {
  max-width: 980px;
  margin: 0 auto;
}

& h2 {
  font-size: clamp(34px, 6vw, 64px);
  letter-spacing: -3px;
  text-shadow: 4px 4px 0 var(--yellow);
  margin-bottom: 8px;
}

& .intro {
  max-width: 520px;
  color: #4d463d;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 34px;
}

& .mascot-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

& .mascot-card {
  background: var(--cream);
  border: 4px solid var(--ink);
  box-shadow: 7px 7px 0 var(--red);
  padding: 14px;
  text-align: center;
}

& .mascot-card img {
  width: 100%;
  height: 190px;
  object-fit: contain;
  filter: drop-shadow(0 8px 6px rgba(0, 0, 0, .15));
}

& .mascot-card h3 {
  margin-top: 8px;
  font-size: 18px;
  letter-spacing: -1px;
}

& .mascot-card p {
  font-family: var(--font-pixel), monospace;
  font-size: 9px;
  letter-spacing: 1px;
  color: #6a5a49;
  margin-top: 4px;
}

@media(max-width:760px) {
  & .mascot-grid {
    grid-template-columns: 1fr 1fr;
  }
  
  & .mascot-card img {
    height: 150px;
  }
}

& .intro {
  font-size: 9px;
  line-height: 2;
}

& h2 {
  font-size: clamp(20px, 4vw, 40px);
  letter-spacing: 0;
  line-height: 1.2;
}

& .mascot-card h3 {
  font-size: 11px;
  letter-spacing: 0;
}

& .mascot-card p {
  font-size: 7px;
}

& .mascot-card:nth-child(1) {
  box-shadow: 7px 7px 0 #d62300;
}

& .mascot-card:nth-child(2) {
  box-shadow: 7px 7px 0 #7a3ba6;
}

& .mascot-card:nth-child(3) {
  box-shadow: 7px 7px 0 #e84f86;
}

& .mascot-card:nth-child(4) {
  box-shadow: 7px 7px 0 #1d1d1d;
}

  & .intro { font-size: 11px; }
  & .mascot-card { min-width: 0; scroll-margin-top: 60px; }
  & .mascot-card h3 { overflow-wrap: anywhere; }
  & .mascot-card img { display: block; width: 100%; }
  @media (max-width: 480px) { & { padding: 60px 18px 80px; } & .mascot-grid { gap: 12px; } & .mascot-card { padding: 10px; } }
 
`;
