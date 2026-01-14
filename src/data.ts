export interface Video {
  id: number;
  title: string;
  url: string;
  description: string;
  category: 'basico' | 'intermediario' | 'avancado';
}

export interface Tip {
  id: number;
  title: string;
  content: string;
  icon: string;
  category: 'dica' | 'tecnica';
}

export const videos: Video[] = [
  {
    id: 1,
    title: 'bater no crystal',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Acerte um jogador com a espada e espere ele sofrer o knockback, depois disso coloque uma obsidian e um cristal enquanto ele ainda estiver no ar. Essa é uma maneira eficaz de estourar o totem de alguém. Isso fica mais fácil se você tiver aplicado no oponente o efeito de slow falling. ',
    category: 'basico'
  },
  {
    id: 2,
    title: 'como usar escudo',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Tente prever quando o seu oponente vai colocar o cristal e agache enquanto segura o escudo levantado. Olhe diretamente para o cristal — se o seu tempo estiver certo, o escudo vai bloquear a maior parte do dano. Ficar na mesma altura do cristal ajuda bastante. ',
    category: 'basico'
  },
  {
    id: 3,
    title: 'Âncora Segura',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Antes de detonar uma âncora, coloque uma obsidian na sua frente para se proteger da explosão. Você não vai receber nenhum dano da âncora se fizer isso corretamente, e ainda pode encaixar um “rainbow” saindo da obsidian se a trajetória do knockback do inimigo permitir. ',
    category: 'basico'
  },
  {
    id: 4,
    title: 'Pegada de Pérola',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Tente prever para onde o seu oponente vai jogar a pérola e coloque um cristal lá pouco antes de ele pousar. Se o seu tempo estiver certo, o cristal vai explodir no momento em que ele chegar, pegando-o de surpresa e estourando o totem instantaneamente. ',
    category: 'basico'
  },
  {
    id: 5,
    title: 'Sem Tick de Dano 💀',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Se um tick de dano não for iniciado, o oponente não vai ser estourado por dois cristais; o primeiro precisa acertar durante o tick de dano dele para que o “double pop” funcione corretamente.',
    category: 'basico'
  },
  {
    id: 6,
    title: 'Ledge Dash',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Ledge dash é quando você joga a pérola para a beirada, pousa rápido e coloca o cristal instantaneamente. É um movimento ágil, agressivo e perfeito para estourar de surpresa, se o seu tempo estiver bem ajustado',
    category: 'basico'
  },
  {
    id: 7,
    title: 'Ledge Dash',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Ledge dash é quando você joga a pérola para a beirada, pousa rápido e coloca o cristal instantaneamente. É um movimento ágil, agressivo e perfeito para estourar de surpresa, se o seu tempo estiver bem ajustado',
    category: 'basico'
  },
  {
    id: 8,
    title: 'Ledge Dash',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Ledge dash é quando você joga a pérola para a beirada, pousa rápido e coloca o cristal instantaneamente. É um movimento ágil, agressivo e perfeito para estourar de surpresa, se o seu tempo estiver bem ajustado',
    category: 'basico'
  }
];

export const tips: Tip[] = [
  {
    id: 1,
    title: 'Sempre tenha totem na mão off',
    content: 'Mantenha um totem da imortalidade na sua mão secundária para proteção automática contra dano fatal.',
    icon: '🛡️',
    category: 'dica'
  },
  {
    id: 2,
    title: 'Use obsidiana para se proteger',
    content: 'Coloque obsidiana ao seu redor rapidamente para bloquear cristais inimigos e criar espaço seguro.',
    icon: '⬛',
    category: 'dica'
  },
  {
    id: 3,
    title: 'Troque de armadura estrategicamente',
    content: 'Troque peças de armadura danificadas durante momentos seguros do combate para manter proteção máxima.',
    icon: '💎',
    category: 'dica'
  },
  {
    id: 4,
    title: 'Pratique o surround',
    content: 'Domine a técnica de cercar seus pés com obsidiana rapidamente (surround) para defesa instantânea.',
    icon: '🔲',
    category: 'tecnica'
  },
  {
    id: 5,
    title: 'Use âncoras no Overworld',
    content: 'Âncoras de renascimento carregadas explodem no Overworld, causando mais dano que cristais.',
    icon: '⚓',
    category: 'tecnica'
  },
  {
    id: 6,
    title: 'Mantenha distância ideal',
    content: 'Fique a 2-3 blocos de distância do oponente para maximizar dano de cristal sem se prejudicar.',
    icon: '📏',
    category: 'tecnica'
  },
  {
    id: 7,
    title: 'Calcule o dano do cristal',
    content: 'Entenda o cálculo de dano baseado na distância e proteção para tomar decisões táticas.',
    icon: '🧮',
    category: 'tecnica'
  },
  {
    id: 8,
    title: 'Use maçãs douradas',
    content: 'Consuma maçãs douradas para regeneração e absorção durante o combate.',
    icon: '🍎',
    category: 'dica'
  },
  {
    id: 9,
    title: 'Domine o hole fighting',
    content: 'Aprenda a lutar dentro de buracos (holes) de obsidiana para defesa superior.',
    icon: '🕳️',
    category: 'tecnica'
  },
  {
    id: 10,
    title: 'Pratique a quebra de cristal',
    content: 'Desenvolva reflexos rápidos para quebrar cristais inimigos antes que explodam.',
    icon: '💥',
    category: 'tecnica'
  }
];
