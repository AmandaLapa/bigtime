export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const range = (p: number, a: number, b: number) => ease(clamp((p - a) / (b - a)));

const transitions = [[.13, .27], [.40, .54], [.67, .81]] as const;
const showcases = [[0, .04, .08, .12], [.27, .31, .35, .39], [.54, .58, .62, .66], [.81, .85, .89, .93]] as const;

export const steps = [
  { label: 'A PULSEIRA', title: 'Encaixe a pulseira', description: 'Resina macia, furos generosos e cheiro de brinde novo.' },
  { label: 'A CAIXA', title: 'A caixa', description: 'Caixa quadrada de resina, aro dourado e botões nas laterais. Peso de relógio de verdade.' },
  { label: 'O VISOR', title: 'O visor', description: 'LCD com hora em AM/PM, dia da semana e segundos miúdos. Bem 1996.' },
  { label: 'OS BOTÕES', title: 'Os botões', description: 'MODE, SET, ALARM e LIGHT: tudo que um digital de respeito precisa ter.' },
] as const;

// A função é pura: mesmos limites, easing, zoom e encaixes do HTML anterior.
export function getStoryFrame(value: number) {
  const raw = clamp(value);
  const p = raw < .5 ? raw / .5 * .7 : .7 + (raw - .5) / .5 * .3;
  const ep = clamp((raw - .5) / .5);
  const strapOpacity = range(p, .02, .22);
  const caseOpacity = range(p, .18, .37);
  const screenOpacity = range(p, .36, .56);
  let edition = 0;
  let rotation = 0;

  transitions.forEach(([start, finish], index) => {
    if (ep >= start) {
      const e = range(ep, start, finish);
      if (ep < finish) rotation = (e < .5 ? 4 * e ** 3 : 1 - (-2 * e + 2) ** 3 / 2) * 180;
      if (e >= .5) edition = index + 1;
    }
  });

  let zoom = 0;
  showcases.forEach(([a, b, c, d]) => { zoom = Math.max(zoom, range(ep, a, b) * (1 - range(ep, c, d))); });
  const step = p >= .7 ? 4 : p >= .5 ? 3 : p >= .35 ? 2 : p >= .17 ? 1 : 0;

  return {
    raw, edition, step, rotation, flip: rotation > 90, zoom,
    strapOpacity, topOffset: lerp(-330, 0, strapOpacity), bottomOffset: lerp(330, 0, strapOpacity),
    caseOpacity, caseScale: lerp(.58, 1, caseOpacity), screenOpacity,
    lift: lerp(0, -6, range(p, .7, 1)),
    editionOpacity: range(p, .7, .75),
    captionOpacity: 1 - range(p, .66, .72),
  };
}

export type StoryFrame = ReturnType<typeof getStoryFrame>;

export function getEditionProgress(index: number) {
  const [, b, c] = showcases[Math.min(3, Math.max(0, index))];
  return .5 + (b + c) / 4;
}
