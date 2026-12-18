'use client';

import styled from 'styled-components';

export const HeaderRoot = styled.header`
& .topbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 60;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 16px 24px;
  background: linear-gradient(to bottom, rgba(231, 227, 216, .97), rgba(231, 227, 216, 0));
}

& .tag {
  font-family: var(--font-pixel), monospace;
  font-size: 11px;
  letter-spacing: 2px;
  border: 2px solid var(--ink);
  padding: 5px 10px;
  color: var(--ink);
  background: var(--yellow);
  box-shadow: 3px 3px 0 var(--ink);
}

& .ticker {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 70;
  background: var(--red);
  color: #fff;
  font-family: var(--font-pixel), monospace;
  font-size: 10px;
  font-weight: bold;
  letter-spacing: 2px;
  text-transform: uppercase;
  overflow: hidden;
  white-space: nowrap;
  border-bottom: 3px solid var(--ink);
}

& .ticker-track {
  display: flex;
  width: max-content;
  animation: marquee 24s linear infinite;
}

& .ticker span {
  display: inline-block;
  padding: 4px 0;
  white-space: nowrap;
}

& .tag {
  font-size: 9px;
  letter-spacing: 1px;
}

& .ticker {
  font-size: 9px;
  letter-spacing: 1px;
}

  & .ticker { line-height: 1.5; }
  & .topbar { top: 23px; padding-top: 9px; pointer-events: none; }
  & .ticker-track { will-change: transform; }
  @media (max-width: 760px) { & .topbar { padding: 8px 16px; } }
 
`;
