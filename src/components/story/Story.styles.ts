'use client';

import styled from 'styled-components';

export const StoryRoot = styled.section`
& {
  height: 1800vh;
  position: relative;
  background: #d9d5ca;
}

& .stage {
  position: sticky;
  isolation: isolate;
  z-index: var(--layer-story);
  top: 0;
  height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(rgba(25, 21, 18, .045) 1px, transparent 1px), linear-gradient(90deg, rgba(25, 21, 18, .045) 1px, transparent 1px), radial-gradient(circle at 50% 50%, #f1eee5, #d3cfc3 74%);
  background-size: 44px 44px, 44px 44px, 100% 100%;
}

/* Local CRT layers: the watch and controls are painted above these. */
& .stage::before,
& .stage::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

& .stage::before {
  background: var(--crt-scanlines);
  mix-blend-mode: multiply;
  opacity: .65;
}

& .stage::after {
  background-image: var(--crt-grain);
  opacity: var(--crt-grain-opacity);
}

& .stage-title {
  position: absolute;
  z-index: 2;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: clamp(100px, 20vw, 280px);
  font-weight: 900;
  letter-spacing: -10px;
  color: transparent;
  -webkit-text-stroke: 1px rgba(25, 21, 18, .08);
  white-space: nowrap;
  pointer-events: none;
  user-select: none;
}

& .step-label {
  position: absolute;
  top: 76px;
  left: 24px;
  z-index: 8;
  font-family: var(--font-pixel), monospace;
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 3px;
  color: var(--ink);
  text-transform: uppercase;
  background: var(--cream);
  border: 2px solid var(--ink);
  padding: 7px 10px;
  box-shadow: 3px 3px 0 var(--yellow);
}

& .step-label::before {
  content: "●";
  margin-right: 8px;
  color: var(--red);
  animation: blink 1s steps(2) infinite;
}

& .caption {
  position: absolute;
  bottom: 64px;
  left: 50%;
  transform: translateX(-50%);
  width: min(90vw, 620px);
  text-align: center;
  z-index: 8;
  background: rgba(231, 227, 216, .85);
  padding: 10px 18px;
}

& .caption h2 {
  font-size: clamp(24px, 4vw, 40px);
  letter-spacing: -1px;
  color: var(--ink);
  text-shadow: 2px 2px 0 var(--yellow);
}

& .caption p {
  margin-top: 8px;
  font-size: 14px;
  color: #5a5147;
  line-height: 1.5;
}

& .progress {
  position: absolute;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  width: min(78vw, 360px);
  height: 7px;
  background: rgba(25, 21, 18, .15);
  z-index: 9;
  border: 2px solid var(--ink);
}

& .progress i {
  display: block;
  height: 100%;
  width: 0%;
  background: var(--red);
}

& .watch-wrap {
  position: relative;
  width: min(86vw, 430px);
  height: min(90vh, 730px);
  z-index: 6;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}

& .watch-svg {
  width: 100%;
  height: 100%;
  overflow: visible;
  filter: drop-shadow(0 14px 9px rgba(30, 20, 10, .32));
}

& .stage-tint {
  position: absolute;
  z-index: 0;
  inset: 0;
  pointer-events: none;
  transition: background .3s;
  background: radial-gradient(circle at 50% 50%, rgba(214, 35, 0, .10), transparent 62%);
}

& .colorway {
  position: absolute;
  right: max(18px, 3vw);
  top: 110px;
  z-index: 12;
  opacity: 0;
  transition: opacity .25s;
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255, 248, 230, .9);
  border: 2px solid var(--ink);
  padding: 10px 12px;
  box-shadow: 4px 4px 0 var(--yellow);
}

& .cw-text {
  text-align: right;
}

& .cw-photo {
  width: 76px;
  height: 76px;
  object-fit: contain;
  border: 2px solid var(--ink);
  background: #fff;
  padding: 3px;
}

& .cw-kicker {
  font-family: var(--font-pixel), monospace;
  font-size: 10px;
  font-weight: bold;
  letter-spacing: 3px;
  color: var(--red);
  text-transform: uppercase;
}

& .colorway h2 {
  font-size: clamp(24px, 4.2vw, 48px);
  line-height: .86;
  letter-spacing: -2px;
  margin-top: 4px;
  text-shadow: 3px 3px 0 var(--yellow);
}

& .colorway p {
  font-family: var(--font-pixel), monospace;
  font-size: 9px;
  letter-spacing: .5px;
  margin-top: 5px;
  color: #4d463d;
}

& .version-rail {
  position: absolute;
  left: 50%;
  bottom: 34px;
  transform: translateX(-50%);
  z-index: 12;
  display: flex;
  gap: 7px;
  opacity: 0;
  transition: opacity .25s;
  flex-wrap: wrap;
  justify-content: center;
  width: min(94vw, 660px);
}

& .v-item {
  font-family: var(--font-pixel), monospace;
  font-size: 9px;
  font-weight: bold;
  letter-spacing: .5px;
  text-transform: uppercase;
  border: 2px solid var(--ink);
  background: var(--cream);
  padding: 7px 9px;
  display: flex;
  align-items: center;
  gap: 6px;
  opacity: .55;
}

& .v-item i {
  display: block;
  width: 11px;
  height: 11px;
  border: 1px solid var(--ink);
  border-radius: 50%;
}

& .v-item.active {
  background: var(--yellow);
  opacity: 1;
  box-shadow: 3px 3px 0 var(--ink);
}

& .stage-title {
  font-size: clamp(60px, 13vw, 190px);
  letter-spacing: 0;
}

& .step-label {
  font-size: 8px;
  letter-spacing: 1px;
}

& .caption h2 {
  font-size: clamp(13px, 2.2vw, 22px);
  line-height: 1.35;
  letter-spacing: 0;
}

& .caption p {
  font-size: 8px;
  line-height: 1.9;
}

& .cw-kicker {
  font-size: 7px;
  letter-spacing: 1px;
}

& .colorway h2 {
  font-size: clamp(13px, 2.2vw, 24px);
  line-height: 1.2;
  letter-spacing: 0;
}

& .colorway p {
  font-size: 7px;
  line-height: 1.6;
}

& .v-item {
  font-size: 7px;
  letter-spacing: 0;
}

@media (max-width:760px) {
  & .step-label {
    top: 64px;
    left: 16px;
    font-size: 9px;
  }
  
  & .watch-wrap {
    height: 78vh;
  }
  
  & .caption {
    bottom: 52px;
  }
}

  & { height: auto; }
  &[data-animated="true"] { height: 1800vh; height: 1800svh; }
  & .stage { position: relative; height: 100vh; height: 100svh; min-height: 560px; }
  &[data-animated="true"] .stage { position: sticky; top: 0; min-height: 0; }
  & .watch-wrap { transform: var(--watch-transform, none); will-change: auto; }
  &[data-animated="true"] .watch-wrap { will-change: transform; }
  & .watch-svg { transform: var(--watch-flip, none); }
  & [data-part="top"], & [data-part="bottom"] { opacity: var(--strap-opacity, 1); }
  & [data-part="case"] { opacity: var(--case-opacity, 1); }
  & [data-part="screen"] { opacity: var(--screen-opacity, 1); }
  & .caption { opacity: var(--caption-opacity, 0); pointer-events: none; }
  & .caption h3 { font-size: clamp(13px, 2.2vw, 22px); line-height: 1.35; letter-spacing: 0; color: var(--ink); text-shadow: 2px 2px 0 var(--yellow); }
  & .caption p { font-size: 10px; }
  & .colorway, & .version-rail { opacity: var(--edition-opacity, 1); }
  & .colorway { pointer-events: none; }
  & .colorway h3 { font-size: clamp(13px, 2.2vw, 24px); line-height: 1.2; letter-spacing: 0; margin-top: 4px; text-shadow: 3px 3px 0 var(--yellow); }
  & .version-rail { list-style: none; }
  & .v-item { text-decoration: none; color: var(--ink); line-height: 1.5; }
  & .v-item.active { opacity: 1; }
  & .progress { display: none; }
  &[data-animated="true"] .progress { display: block; }
  & .progress i { width: var(--story-progress, 0%); }
  & .cw-photo { flex-shrink: 0; }
  &[data-animated="true"] .version-rail[data-visible="false"] { visibility: hidden; pointer-events: none; }
  &[data-animated="true"] .colorway[data-visible="false"] { visibility: hidden; }
  @media (max-width: 760px) {
    & .stage-title { font-size: clamp(36px, 12vw, 120px); }
    & .colorway { top: 108px; right: 12px; padding: 6px; gap: 6px; max-width: 65vw; }
    & .cw-photo { width: 46px; height: 46px; }
    & .colorway h3 { font-size: 11px; }
    & .cw-kicker, & .colorway p { font-size: 7px; }
    & .step-label { max-width: calc(100% - 32px); line-height: 1.6; }
    & .caption { bottom: 48px; }
    & .version-rail { bottom: 39px; gap: 4px; }
    & .v-item { font-size: 7px; padding: 6px; min-height: 28px; }
    & .watch-wrap { height: 78vh; height: 78svh; }
  }
 
`;
