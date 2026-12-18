import { CampaignRoot } from './Campaign.styles';

const highlights = [
  ['Exclusiva', 'Edição feita para quem viveu os anos 90 e não abre mão de um item de coleção.'],
  ['Poucas unidades', 'Estoque limitado e feito para poucos. Cada unidade é uma peça rara na estante de quem coleciona.'],
  ['Nostalgia', 'Visor LCD, resina colorida e os personagens da turma. Tudo para voltar no tempo.'],
  ['Colecione', 'Quatro edições: Ronald, Grimace, Birdie e Papa-Burger. Dá para ter todas?'],
] as const;

export function Campaign() {
  return (
    <CampaignRoot id="campaign" aria-labelledby="campaign-title">
      <div className="section-head">
        <h2 id="campaign-title">O TEMPO PASSA.<br />A NOSTALGIA FICA.</h2>
        <p>O Big Time é uma edição exclusiva para os noventistas que colecionam. Um relógio feito para quem guarda brinde de Happy Meal como tesouro.</p>
      </div>
      <div className="cards">
        {highlights.map(([title, description], i) => (
          <article key={title} className="card">
            <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <div className="cta">
        <div><h3>GARANTA O SEU<br />ANTES QUE ACABE.</h3>
          <p>Edição exclusiva para colecionadores noventistas. Estoque limitado.</p>
        </div>
        <a href="#story">Ver o relógio</a>
      </div>
    </CampaignRoot>
  );
}
