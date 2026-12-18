import { HeroRoot } from './Hero.styles';

export function Hero() {
  return (
    <HeroRoot aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Coleção limitada • Happy Meal</p>
        <h1 id="hero-title">BIG<br /><span>TIME</span></h1>
        <p className="lead">Um relógio digital de resina, visor LCD, hora em AM/PM e quatro edições com os personagens da turma. Monte o seu rolando a página.</p>
        <a className="scroll-hint" href="#story">Role para montar <span aria-hidden="true">↓</span></a>
      </div>
    </HeroRoot>
  );
}
