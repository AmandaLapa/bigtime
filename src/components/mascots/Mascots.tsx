import Image from 'next/image';
import { editions, mascotImage } from '@/lib/editions';
import { MascotsRoot } from './Mascots.styles';

export function Mascots() {
  return (
    <MascotsRoot id="mascots" aria-labelledby="mascots-title">
      <div className="mascots-inner">
        <h2 id="mascots-title">OS MASCOTES.</h2>
        <p className="intro">Cada edição do Big Time homenageia um personagem clássico. Aqui estão eles, do jeito que apareciam na propaganda.</p>
        <div className="mascot-grid">
          {editions.map(edition => (
            <article key={edition.id} id={`edition-${edition.id}`} className="mascot-card">
              <Image src={mascotImage(edition)} alt={edition.alt} width={edition.mascotWidth} height={edition.mascotHeight} sizes="(max-width: 760px) 44vw, 225px" />
              <h3>{edition.title}</h3>
              <p>{edition.label}</p>
            </article>
          ))}
        </div>
      </div>
    </MascotsRoot>
  );
}
