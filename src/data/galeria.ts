// Fotos e vídeos do carrossel "Conheça a loja".
// Foto:  public/galeria/<arquivo>-640.webp e <arquivo>-1280.webp
// Vídeo: public/galeria/<arquivo>.mp4 e capa public/galeria/<arquivo>.webp
// Enquanto a lista estiver vazia, a seção não aparece no site.
export type Midia =
  | { tipo: 'foto'; arquivo: string; legenda: string }
  | { tipo: 'video'; arquivo: string; legenda: string; vertical?: boolean };

export const galeria: Midia[] = [];
