export const editions = [
  { id: 'ronald', mascotWidth: 480, mascotHeight: 600, name: 'RONALD', title: 'Ronald', alt: 'Ronald McDonald', desc: 'Vermelho edição Ronald', label: 'EDIÇÃO VERMELHA', tint: '214,35,0', color: '#d62300' },
  { id: 'grimace', mascotWidth: 600, mascotHeight: 392, name: 'GRIMACE', title: 'Grimace', alt: 'Grimace', desc: 'Roxo edição Grimace', label: 'EDIÇÃO ROXA', tint: '122,59,166', color: '#7a3ba6' },
  { id: 'birdie', mascotWidth: 457, mascotHeight: 546, name: 'BIRDIE', title: 'Birdie', alt: 'Birdie', desc: 'Rosa edição Birdie', label: 'EDIÇÃO ROSA', tint: '232,79,134', color: '#e84f86' },
  { id: 'papa-burger', mascotWidth: 534, mascotHeight: 552, name: 'PAPA-BURGER', title: 'Papa-Burger', alt: 'Papa-Burger', desc: 'Preto edição Papa-Burger', label: 'EDIÇÃO PRETA', tint: '30,30,30', color: '#1d1d1d' },
] as const;
export type Edition = typeof editions[number];
export const watchImage = (edition: Edition) => `/watches/${edition.id}.webp`;
export const mascotImage = (edition: Edition) => `/mascots/${edition.id}.webp`;
