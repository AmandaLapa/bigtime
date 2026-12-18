import Link from "next/link";
import { HeroRoot } from '@/components/hero/Hero.styles';

export default function NotFound() {
  return (
    <main id="conteudo">
      <HeroRoot aria-labelledby="not-found-title">
        <div className="hero-copy">
          <p className="eyebrow">Página não encontrada</p>
          <h1 id="not-found-title">404</h1>
          <p className="lead">Parece que essa página ficou no passado.</p>
          <Link className="scroll-hint" href="/">Voltar ao Big Time</Link>
        </div>
      </HeroRoot>
    </main>
  );
}
