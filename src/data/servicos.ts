import type { IconName } from './icons';

export interface Item {
  nome: string;
  resumo: string;
  icon: IconName;
  // Foto em public/fotos/<foto>-480.webp e -800.webp (opcional; sem foto, aparece o ícone)
  foto?: string;
  // Enquadramento da foto no card (CSS object-position)
  pos?: string;
  // true = mostra a foto inteira, sem cortar (fundo desfocado preenche as sobras)
  inteira?: boolean;
}

// Oficina: consertos e manutenção (bikes urbanas, de passeio e infantis)
export const consertos: Item[] = [
  { icon: 'wrench', foto: 'reforma-geral', inteira: true, nome: 'Reforma geral de bike', resumo: 'Sua bike antiga de volta à ativa: revisão completa, troca das peças gastas e tudo regulado.' },
  { icon: 'wrench', foto: 'revisao-completa', nome: 'Revisão completa', resumo: 'Limpeza, lubrificação, regulagem de freios e marchas, aperto geral e checagem de peças.' },
  { icon: 'tire', foto: 'pneu-e-camara', nome: 'Pneu furado e câmara', resumo: 'Remendo ou troca de câmara de ar e troca de pneus gastos.' },
  { icon: 'brake', foto: 'freios', nome: 'Freios', resumo: 'Regulagem e troca de sapatas, cabos e manetes. Freio que chia ou não segura.' },
  { icon: 'gear', foto: 'marchas-e-cambio', nome: 'Marchas e câmbio', resumo: 'Regulagem de câmbio, troca de passador e de cabos. Marcha que pula ou não entra.' },
  { icon: 'chain', foto: 'corrente-coroa-catraca', nome: 'Corrente, coroa e catraca', resumo: 'Troca da transmissão gasta, corrente que escapa ou faz barulho.' },
  { icon: 'wheel', foto: 'rodas-e-raios', inteira: true, nome: 'Rodas e pneus', resumo: 'Aros, pneus e câmaras novos, centragem de aro empenado, troca de raios e manutenção de cubos.' },
  { icon: 'drop', foto: 'limpeza-e-lubrificacao', nome: 'Limpeza e lubrificação', resumo: 'Bike limpa e lubrificada roda mais leve e dura mais.' },
  { icon: 'box', foto: 'montagem-de-bike', nome: 'Montagem de bike', resumo: 'Montamos a bike que veio na caixa, com tudo regulado e pronto para pedalar.' },
  { icon: 'seat', foto: 'ajustes-e-regulagens', nome: 'Ajustes e regulagens', resumo: 'Altura de selim e guidão, folga de direção e movimento central.' },
  { icon: 'kid', foto: 'bike-infantil', inteira: true, nome: 'Bike infantil', resumo: 'Conserto de bikes de criança, instalação e ajuste de rodinhas laterais.' },
];

// Venda de bicicletas
export const bikes: Item[] = [
  { icon: 'bike', foto: 'venda-urbana', inteira: true, nome: 'Bikes urbanas', resumo: 'Para ir ao trabalho, ao mercado e se locomover pela cidade.' },
  { icon: 'basket', foto: 'venda-passeio', inteira: true, nome: 'Bikes de passeio', resumo: 'Confortáveis, com posição mais ereta. Ótimas para lazer e para quem está voltando a pedalar.' },
  { icon: 'kid', foto: 'venda-infantil', inteira: true, nome: 'Bikes infantis', resumo: 'Para todas as idades, com ou sem rodinhas. Ajudamos a escolher o aro certo para a criança.' },
  { icon: 'tag', foto: 'quadros-pronta-entrega', inteira: true, nome: 'Quadros a pronta entrega', resumo: 'Quadros de vários modelos e cores na loja, para montar a bike do seu jeito.' },
];

// Acessórios
export const acessorios: Item[] = [
  { icon: 'helmet', nome: 'Capacetes', resumo: 'Adulto e infantil.' },
  { icon: 'lock', nome: 'Cadeados e travas', resumo: 'Para deixar a bike presa com segurança.' },
  { icon: 'light', nome: 'Faróis e lanternas', resumo: 'Para ver e ser visto à noite.' },
  { icon: 'bell', nome: 'Campainhas e retrovisores', resumo: 'Mais segurança no trânsito.' },
  { icon: 'basket', nome: 'Cestinhas e bagageiros', resumo: 'Para levar compras e bolsas.' },
  { icon: 'pump', nome: 'Bombas de ar', resumo: 'Mantenha o pneu sempre calibrado.' },
  { icon: 'drop', nome: 'Garrafas e suportes', resumo: 'Hidratação durante o pedal.' },
  { icon: 'kid', nome: 'Rodinhas laterais', resumo: 'Para quem está aprendendo.' },
];

// Peças de reposição
export const pecas: string[] = [
  'Pneus e câmaras de ar',
  'Sapatas, cabos e manetes de freio',
  'Correntes, coroas e catracas',
  'Câmbios e passadores',
  'Selins e canotes',
  'Pedais',
  'Manoplas',
  'Aros e raios',
  'Cabos e conduítes',
  'Rolamentos e movimento central',
];
