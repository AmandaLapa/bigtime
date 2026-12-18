import { HeaderRoot } from './Header.styles';

const announcement = 'NOVO BIG TIME ★ O RELÓGIO OFICIAL DO HAPPY MEAL ★ EDIÇÕES RONALD, GRIMACE, BIRDIE E PAPA-BURGER ★ COLEÇÃO LIMITADA 1996 ★ ';

export function Header() {
  return (
    <HeaderRoot>
      <div className="ticker">
        <div className="ticker-track">
          <span>{announcement}</span>
          <span aria-hidden="true">{announcement}</span>
        </div>
      </div>
      <div className="topbar"><p className="tag">NOVO • 1996</p></div>
    </HeaderRoot>
  );
}
