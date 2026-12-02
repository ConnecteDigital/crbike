// Fotos e vídeos do carrossel "Conheça a loja".
// Foto:  public/galeria/<arquivo>-640.webp e <arquivo>-1280.webp
// Vídeo: public/galeria/<arquivo>.mp4 e capa public/galeria/<arquivo>.webp
// Enquanto a lista estiver vazia, a seção não aparece no site.
export type Midia =
  | { tipo: 'foto'; arquivo: string; legenda: string }
  | { tipo: 'video'; arquivo: string; legenda: string; vertical?: boolean };

export const galeria: Midia[] = [
  { tipo: 'video', arquivo: 'tour-pela-loja', legenda: 'Tour pela loja: fachada, peças, oficina e bikes', vertical: true },
  { tipo: 'video', arquivo: 'galpao-estoque', legenda: 'Nosso galpão: estoque de bicicletas', vertical: true },
  { tipo: 'video', arquivo: 'vitrine-de-bikes', legenda: 'Bikes à venda na loja', vertical: true },
  { tipo: 'video', arquivo: 'bike-personalizada', legenda: 'Bike personalizada montada na oficina', vertical: true },
  { tipo: 'video', arquivo: 'detalhes-da-bike', legenda: 'Detalhes: transmissão, freio a disco e suspensão', vertical: true },
];
