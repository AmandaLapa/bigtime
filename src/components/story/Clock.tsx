'use client';

import { memo, useEffect, useState } from 'react';

const segments: Record<string, string> = {
  '0': 'abcdef', '1': 'bc', '2': 'abdeg', '3': 'abcdg',
  '4': 'bcfg', '5': 'acdfg', '6': 'acdefg', '7': 'abc',
  '8': 'abcdefg', '9': 'abcdfg', ' ': '',
};
const weekdays = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const pad = (n: number) => String(n).padStart(2, '0');

export function getClockParts(date: Date) {
  const h = date.getHours();
  return {
    h: String(h % 12 || 12).padStart(2, ' '), m: pad(date.getMinutes()), s: pad(date.getSeconds()),
    ampm: h >= 12 ? 'PM' : 'AM', weekday: weekdays[date.getDay()], day: pad(date.getDate()),
  };
}

function Digit({ x, y, w, h, t, value }: { x: number; y: number; w: number; h: number; t: number; value: string }) {
  const hh = h / 2, s = t * .45;
  const points = {
    a: [[s, 0], [w-s, 0], [w-t, t], [t, t]],
    d: [[t, h-t], [w-t, h-t], [w-s, h], [s, h]],
    g: [[s, hh], [t, hh-t/2], [w-t, hh-t/2], [w-s, hh], [w-t, hh+t/2], [t, hh+t/2]],
    f: [[0, s], [t, t+s*.4], [t, hh-t/2-s*.4], [0, hh-s*.4]],
    b: [[w, s], [w, hh-s*.4], [w-t, hh-t/2-s*.4], [w-t, t+s*.4]],
    e: [[0, hh+s*.4], [t, hh+t/2+s*.4], [t, h-t-s*.4], [0, h-s]],
    c: [[w, hh+s*.4], [w, h-s], [w-t, h-t-s*.4], [w-t, hh+t/2+s*.4]],
  };
  return (
    <g transform={`translate(${x} ${y}) skewX(-7)`}>
      {Object.entries(points).map(([segment, coords]) => <polygon key={segment} points={coords.map(p => p.join(',')).join(' ')} fill="#283024" opacity={(segments[value] ?? '').includes(segment) ? 1 : .07} />)}
    </g>
  );
}

const blank = { h: '  ', m: '  ', s: '  ', ampm: '', weekday: '', day: '' };

export const Clock = memo(function Clock({ visible, clipId }: { visible: boolean; clipId: string }) {
  const [time, setTime] = useState(blank);
  useEffect(() => {
    if (!visible) return;
    let timer: ReturnType<typeof setTimeout>;
    let initialFrame = 0;
    function tick() {
      setTime(getClockParts(new Date()));
      timer = setTimeout(tick, 1000 - Date.now() % 1000);
    }
    function start() {
      clearTimeout(timer);
      cancelAnimationFrame(initialFrame);
      if (!document.hidden) initialFrame = requestAnimationFrame(tick);
    }
    start();
    document.addEventListener('visibilitychange', start);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(initialFrame);
      document.removeEventListener('visibilitychange', start);
    };
  }, [visible]);

  return (
    <g data-part="screen" clipPath={`url(#${clipId})`} style={{ mixBlendMode: 'multiply' }}>
      <g fontFamily="var(--font-pixel), monospace" fontWeight="bold" fill="#283024">
        <text x="434" y="548" fontSize="8">{time.ampm}</text>
        <text x="503" y="548" fontSize="8">{time.weekday}</text>
        <text x="575" y="548" fontSize="8">{time.day}</text>
      </g>
      <path d="M431 552H591" stroke="#56614d" strokeWidth=".65" opacity=".48"/>
      <Digit x={436} y={556} w={21} h={36} t={4} value={time.h[0]} />
      <Digit x={461} y={556} w={21} h={36} t={4} value={time.h[1]} />
      <Digit x={498} y={556} w={21} h={36} t={4} value={time.m[0]} />
      <Digit x={523} y={556} w={21} h={36} t={4} value={time.m[1]} />
      {[564, 579].map(y => <rect key={y} x="487" y={y} width="4" height="4" fill="#283024" />)}
      <Digit x={560} y={572} w={12} h={20} t={2.8} value={time.s[0]} />
      <Digit x={575} y={572} w={12} h={20} t={2.8} value={time.s[1]} />
      <g fontFamily="var(--font-pixel), monospace" fontSize="6" fontWeight="bold" fill="#303829">
        <text x="434" y="599">ALARM</text><text x="487" y="599">CHRONO</text><text x="558" y="599">50M</text>
      </g>
    </g>
  );
});
