'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { editions, mascotImage } from '@/lib/editions';
import { steps } from '@/lib/story-animation';
import { StoryRoot } from './Story.styles';
import { useStoryAnimation } from './useStoryAnimation';
import { Watch } from './Watch';

export function Story() {
  const root = useRef<HTMLElement>(null);
  const { snapshot, visible, chooseEdition } = useStoryAnimation(root);
  const { edition: index, step, showEditions, showCaption } = snapshot;
  const edition = editions[index];
  const title = index === 0 ? 'BIG TIME' : edition.name;
  const piece = steps[Math.min(step, 3)];

  return (
    <StoryRoot id="story" ref={root} aria-labelledby="story-heading">
      <h2 id="story-heading" className="sr-only">Monte seu relógio Big Time e conheça as quatro edições</h2>
      <div className="stage">
        <div className="stage-tint" aria-hidden="true" style={{ background: `radial-gradient(circle at 50% 52%,rgba(${edition.tint},.24),transparent 62%)` }} />
        <div className="stage-title" aria-hidden="true" style={{ WebkitTextStroke: index === 0 ? '1px rgba(25,21,18,.08)' : '1px rgba(25,21,18,.10)' }}>{title}</div>
        <p className="step-label">{step === 4 ? `EDIÇÃO — ${edition.name}` : `PEÇA 0${step + 1} — ${piece.label}`}</p>
        <Watch editionIndex={index} visible={visible} />
        <div className="colorway" data-visible={showEditions} aria-hidden={!showEditions}>
          <div className="cw-text">
            <span className="cw-kicker">Edição especial</span>
            <h3>{edition.name}</h3>
            <p>{edition.desc}</p>
          </div>
          <Image className="cw-photo" src={mascotImage(edition)} width={76} height={76} alt={edition.alt} sizes="76px" />
        </div>
        <nav aria-label="Edições Big Time" data-visible={showEditions} className="version-rail">
          {editions.map((item, i) => (
            <a key={item.id} href={`#edition-${item.id}`} tabIndex={showEditions ? 0 : -1}
              aria-current={index === i ? 'true' : undefined} className={`v-item${index === i ? ' active' : ''}`}
              onClick={event => { if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && chooseEdition(i)) event.preventDefault(); }}>
              <i aria-hidden="true" style={{ background: item.color }} />{item.title}
            </a>
          ))}
        </nav>
        <div className="caption" aria-hidden={!showCaption}>
          <h3>{piece.title}</h3><p>{piece.description}</p>
        </div>
        <div className="progress" role="progressbar" aria-label="Progresso da montagem e das edições" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}>
          <i aria-hidden="true" />
        </div>
      </div>
    </StoryRoot>
  );
}
