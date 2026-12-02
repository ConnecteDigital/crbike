// Fotos e vídeos do carrossel "Conheça a loja".
// Foto:  public/galeria/<arquivo>-640.webp e <arquivo>-1280.webp
// Vídeo: public/galeria/<arquivo>.mp4 e capa public/galeria/<arquivo>.webp
// Enquanto a lista estiver vazia, a seção não aparece no site.
export type Midia =
  | { tipo: 'foto'; arquivo: string; legenda: string; vertical?: boolean; proporcao?: number }
  | { tipo: 'video'; arquivo: string; legenda: string; vertical?: boolean };

export const galeria: Midia[] = [
  { tipo: 'video', arquivo: 'tour-pela-loja', legenda: 'Tour pela loja: fachada, peças, oficina e bikes', vertical: true },
  { tipo: 'foto', arquivo: 'loja-painel', legenda: 'Nossa loja, com o painel iluminado da CR Bike Shop', vertical: true, proporcao: 0.750 },
  { tipo: 'foto', arquivo: 'loja-corredor-bikes', legenda: 'Corredor da loja com bikes de todos os tamanhos', vertical: true, proporcao: 0.562 },
  { tipo: 'foto', arquivo: 'oficina-mtb', legenda: 'Mountain bike full suspension na oficina', vertical: true, proporcao: 0.734 },
  { tipo: 'foto', arquivo: 'cliente-bike-preta', legenda: 'Mais um cliente saindo de bike nova', vertical: true, proporcao: 0.750 },
  { tipo: 'video', arquivo: 'galpao-estoque', legenda: 'Nosso galpão: estoque de bicicletas', vertical: true },
  { tipo: 'foto', arquivo: 'loja-mtb-exposicao', legenda: 'Mountain bike em exposição na loja', vertical: true, proporcao: 0.562 },
  { tipo: 'foto', arquivo: 'cliente-mtb-laranja', legenda: 'Mountain bike nova, com freio a disco e suspensão', vertical: true, proporcao: 0.750 },
  { tipo: 'foto', arquivo: 'cliente-bike-vermelha', legenda: 'Bike nova entregue, pronta para rodar', vertical: true, proporcao: 0.750 },
  { tipo: 'video', arquivo: 'vitrine-de-bikes', legenda: 'Bikes à venda na loja', vertical: true },
  { tipo: 'foto', arquivo: 'loja-vitrine', legenda: 'Vitrine com bikes de vários modelos e tamanhos', vertical: true, proporcao: 0.750 },
  { tipo: 'video', arquivo: 'quadros-expostos', legenda: 'Quadros expostos na loja', vertical: true },
  { tipo: 'foto', arquivo: 'cliente-bike-azul', legenda: 'Cliente aprovou a bike nova', vertical: true, proporcao: 0.750 },
  { tipo: 'foto', arquivo: 'cliente-bike-vermelha-adulto', legenda: 'Bike para o dia a dia, com marchas', vertical: true, proporcao: 0.562 },
  { tipo: 'foto', arquivo: 'primeira-bike', legenda: 'A primeira bike, com rodinhas e cestinha', vertical: true, proporcao: 0.750 },
  { tipo: 'foto', arquivo: 'cliente-bike-presente', legenda: 'Bike nova de presente, com balão e tudo', vertical: true, proporcao: 0.750 },
  { tipo: 'foto', arquivo: 'bike-roxa-personalizada', legenda: 'Bike personalizada com aros e pneus roxos', vertical: true, proporcao: 0.750 },
  { tipo: 'video', arquivo: 'bike-personalizada', legenda: 'Bike personalizada montada na oficina', vertical: true },
  { tipo: 'foto', arquivo: 'cliente-bike-viking', legenda: 'Joinha de cliente satisfeito', vertical: true, proporcao: 0.750 },
  { tipo: 'foto', arquivo: 'cliente-bike-preta-aro-26', legenda: 'Bike de marcha pronta para o dia a dia', vertical: true, proporcao: 0.750 },
  { tipo: 'foto', arquivo: 'cliente-bike-raio', legenda: 'Bike aro 26 com freio a disco', vertical: true, proporcao: 0.750 },
  { tipo: 'foto', arquivo: 'cliente-bike-cromada', legenda: 'Bike de quadro colorido, pronta para rodar', vertical: true, proporcao: 0.750 },
  { tipo: 'video', arquivo: 'detalhes-da-bike', legenda: 'Detalhes: transmissão, freio a disco e suspensão', vertical: true },
  { tipo: 'foto', arquivo: 'cliente-bike-preta-2', legenda: 'Mais um cliente atendido na loja', vertical: true, proporcao: 0.562 },
];
