'use client';

import styled from 'styled-components';

export const CampaignRoot = styled.section`
& {
  padding: 100px 24px 120px;
  background: var(--paper);
  position: relative;
}

& .section-head {
  max-width: 980px;
  margin: 0 auto 42px;
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 20px;
  flex-wrap: wrap;
}

& .section-head h2 {
  font-size: clamp(38px, 7vw, 76px);
  line-height: .9;
  letter-spacing: -4px;
  color: var(--ink);
  text-shadow: 4px 4px 0 var(--red);
}

& .section-head p {
  max-width: 380px;
  color: #554c42;
  font-size: 14px;
  line-height: 1.6;
}

& .cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  max-width: 980px;
  margin: 0 auto;
}

& .card {
  background: var(--cream);
  color: var(--ink);
  border: 4px solid var(--ink);
  padding: 22px 18px;
  box-shadow: 7px 7px 0 var(--red);
  transition: transform .2s;
}

& .card:hover {
  transform: translate(-3px, -3px);
  box-shadow: 10px 10px 0 var(--yellow);
}

& .card span {
  font-family: var(--font-pixel), monospace;
  font-size: 10px;
  letter-spacing: 2px;
  color: var(--red);
  font-weight: bold;
}

& .card h3 {
  margin: 10px 0 6px;
  font-size: 22px;
  letter-spacing: -1px;
}

& .card p {
  font-size: 12px;
  line-height: 1.5;
  color: #4b3a2c;
}

& .cta {
  max-width: 980px;
  margin: 68px auto 0;
  background: var(--red);
  border: 5px solid var(--ink);
  padding: 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  box-shadow: 12px 12px 0 var(--yellow);
}

& .cta h3 {
  font-size: clamp(26px, 4vw, 42px);
  line-height: .95;
  letter-spacing: -2px;
  color: #fff;
}

& .cta p {
  font-size: 13px;
  color: #ffd9c9;
  margin-top: 6px;
}

& .cta a {
  display: inline-block;
  background: var(--yellow);
  color: var(--ink);
  text-decoration: none;
  font-weight: 900;
  font-size: 14px;
  letter-spacing: 1px;
  padding: 15px 24px;
  border: 3px solid var(--ink);
  box-shadow: 5px 5px 0 var(--ink);
  text-transform: uppercase;
}

& .section-head h2 {
  font-size: clamp(22px, 4.4vw, 50px);
  line-height: 1.2;
  letter-spacing: 0;
}

& .section-head p {
  font-size: 9px;
  line-height: 2;
}

& .card span {
  font-size: 8px;
}

& .card h3 {
  font-size: 13px;
  letter-spacing: 0;
  line-height: 1.4;
}

& .card p {
  font-size: 8px;
  line-height: 1.9;
}

& .cta h3 {
  font-size: clamp(15px, 2.5vw, 26px);
  line-height: 1.3;
  letter-spacing: 0;
}

& .cta p {
  font-size: 8px;
  line-height: 1.8;
}

& .cta a {
  font-size: 10px;
  letter-spacing: 0;
}

& .section-head h2 {
  flex: 1 1 100%;
  font-size: clamp(11px, 2.4vw, 28px);
  line-height: 1.5;
}

@media (max-width:760px) {
  & .cards {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width:480px) {
  & .cards {
    grid-template-columns: 1fr;
  }
}

  & .section-head p { font-size: 11px; }
  & .card p, & .cta p { font-size: 10px; }
  & .card { min-width: 0; }
  & .card h3 { overflow-wrap: anywhere; }
  & .cta a { line-height: 1.6; }
  & .cta { padding: clamp(20px, 4vw, 34px); }
  @media (max-width: 480px) { & { padding: 60px 18px 80px; } }
 
`;
