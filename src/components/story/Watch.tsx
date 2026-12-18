'use client';

import { memo, useId } from 'react';
import { editions, watchImage } from '@/lib/editions';
import { Clock } from './Clock';

const photoTransform = 'translate(-13.269358 -4.645930) scale(0.51621443)';

function FriesIcon() {
  return (
    <g transform="translate(574 680) scale(1.02)" shapeRendering="crispEdges" pointerEvents="none" aria-hidden="true">
      <rect x="2" y="2" width="3" height="9" fill="#ffd33d" />
      <rect x="6" y="0" width="3" height="11" fill="#ffe36b" />
      <rect x="10" y="3" width="3" height="8" fill="#ffd33d" />
      <rect x="14" y="1" width="3" height="10" fill="#ffe36b" />
      <rect x="1" y="9" width="17" height="2" fill="#f0b400" />
      <path d="M1 10h18l-2 11H3z" fill="#d62300" stroke="#7a1000" strokeWidth="1" />
      <rect x="7" y="13" width="6" height="4" fill="#ffc300" />
    </g>
  );
}

export const Watch = memo(function Watch({ editionIndex, visible }: { editionIndex: number; visible: boolean }) {
  const uid = useId();
  const edition = editions[editionIndex];
  const id = (part: string) => `${uid}-${part}`;
  const photo = `#${id('photo-' + edition.id)}`;
  const clip = (part: string) => `url(#${id(part)})`;
  return (
    <div className="watch-wrap">
      <svg className="watch-svg" viewBox="0 0 500 780" role="img" aria-label={`Relógio digital Big Time, edição ${edition.title}`}>
        <defs>
          {editions.map(item => <image key={item.id} id={id('photo-' + item.id)} x="0" y="0" width="1024" height="1536" href={watchImage(item)} />)}
          <clipPath id={id('top')} clipPathUnits="userSpaceOnUse"><path d="M0 0H1024V436H592L589 460H432L429 436H0Z"/></clipPath>
          <clipPath id={id('case')} clipPathUnits="userSpaceOnUse"><path d="M0 434H430L433 458H587L590 434H1024V785H592L588 764H433L429 785H0Z"/></clipPath>
          <clipPath id={id('bottom')} clipPathUnits="userSpaceOnUse"><path d="M0 783H428L432 762H589L593 783H1024V1536H0Z"/></clipPath>
          <clipPath id={id('lcd')} clipPathUnits="userSpaceOnUse"><rect x="424" y="536" width="174" height="69" rx="5"/></clipPath>
        </defs>
        <g data-part="top">
          <g transform={photoTransform}><use href={photo} clipPath={clip('top')} /></g>
        </g>
        <g data-part="bottom">
          <g transform={photoTransform}>
            <use href={photo} clipPath={clip('bottom')} />
            <text x="510" y="1457" textAnchor="middle" fontFamily="var(--font-pixel), monospace" fontSize="16" fontWeight="bold" letterSpacing="1"
              textLength="114" lengthAdjust="spacingAndGlyphs" fill="#ffcf66" opacity=".94" stroke="#431a12" strokeOpacity=".45"
              strokeWidth=".65" paintOrder="stroke fill" pointerEvents="none">BIG TIME</text>
          </g>
        </g>
        <g data-part="case">
          <g transform={photoTransform}>
            <use href={photo} clipPath={clip('case')} />
            <FriesIcon />
            <Clock visible={visible} clipId={id('lcd')} />
          </g>
        </g>
      </svg>
    </div>
  );
});
