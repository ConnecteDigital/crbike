import type { IconName } from './icons';

export interface Item {
  nome: string;
  resumo: string;
  icon: IconName;
  // Foto em public/fotos/<foto>-480.webp e -800.webp (opcional; sem foto, aparece o ícone)
  foto?: string;
  // Enquadramento da foto no card (CSS object-position)
  pos?: string;
}

// Oficina: consertos e manutenção (bikes urbanas, de passeio e infantis)
export const consertos: Item[] = [
  { icon: 'wrench', foto: 'revisao-completa', nome: 'Revisão completa', resumo: 'Limpeza, lubrificação, regulagem de freios e marchas, aperto geral e checagem de peças.' },
  { icon: 'wrench', foto: 'reforma-geral', nome: 'Conserto e reforma geral', resumo: 'Sua bike parada ou antiga de volta à ativa: conserto, troca das peças gastas e tudo regulado.' },
  { icon: 'chain', foto: 'corrente-coroa-catraca', nome: 'Lubrificação premium', resumo: 'Limpeza profunda e lubrificação da corrente, coroa e catraca com produtos de alta performance: pedal mais leve e silencioso.' },
  { icon: 'tag', foto: 'quadros-pronta-entrega', nome: 'Quadros a pronta entrega', resumo: 'Quadros de vários modelos e cores na loja. Montamos a bike do seu jeito, com as peças que você escolher.' },
  { icon: 'tire', foto: 'conserto-de-pneu', nome: 'Conserto de pneu', resumo: 'Pneu furado, rasgado ou gasto: consertamos ou trocamos o pneu e deixamos calibrado.' },
  { icon: 'tire', foto: 'camara-de-ar', nome: 'Conserto de câmara de ar', resumo: 'Remendo ou troca da câmara de ar, com teste de vazamento antes de entregar.' },
  { icon: 'brake', foto: 'freios', nome: 'Freios', resumo: 'Regulagem e troca de sapatas, cabos e manetes. Freio que chia ou não segura.' },
  { icon: 'gear', foto: 'marchas-e-cambio', nome: 'Marchas e câmbio', resumo: 'Regulagem de câmbio, troca de passador e de cabos. Marcha que pula ou não entra.' },
  { icon: 'wheel', foto: 'rodas-e-raios', nome: 'Rodas e pneus', resumo: 'Aros, pneus e câmaras novos, centragem de aro empenado, troca de raios e manutenção de cubos.' },
  { icon: 'drop', foto: 'limpeza-e-lubrificacao', nome: 'Lavagem e lubrificação', resumo: 'Lavagem completa da bike e lubrificação da transmissão: roda mais leve e dura mais.' },
  { icon: 'box', foto: 'montagem-de-bike', nome: 'Montagem de bike', resumo: 'Montamos a bike que veio na caixa, com tudo regulado e pronto para pedalar.' },
  { icon: 'seat', foto: 'ajustes-e-regulagens', nome: 'Ajustes e regulagens', resumo: 'Altura de selim e guidão, folga de direção e movimento central.' },
];

// Venda de bicicletas
export const bikes: Item[] = [
  { icon: 'bike', foto: 'venda-urbana', nome: 'Bicicleta urbana', resumo: 'Para ir ao trabalho, ao mercado e se locomover pela cidade.' },
  { icon: 'basket', foto: 'venda-passeio', nome: 'Bicicleta de passeio', resumo: 'Confortáveis, com posição mais ereta. Ótimas para lazer e para quem está voltando a pedalar.' },
  { icon: 'kid', foto: 'venda-infantil', nome: 'Bicicleta infantil', resumo: 'Para todas as idades, com ou sem rodinhas. Ajudamos a escolher o aro certo para a criança.' },
  { icon: 'bike', foto: 'venda-premium', nome: 'Bicicleta aro 29 premium', resumo: 'Bicicleta aro 29 com freio a disco hidráulico e suspensão, para trilha e cidade. Consulte modelos e preços no WhatsApp.' },
];

// Roupas e acessórios com foto (cards grandes)
export const roupas: Item[] = [
  { icon: 'tag', foto: 'roupa-conjunto', nome: 'Conjuntos de ciclismo', resumo: 'Camisa e bermuda ou bretelle, em várias cores e tamanhos.' },
  { icon: 'tag', foto: 'roupa-camisa', nome: 'Camisas de ciclismo', resumo: 'Tecido leve, que seca rápido, com zíper e bolsos nas costas.' },
  { icon: 'seat', foto: 'roupa-bermuda-gel', nome: 'Bermudas com forro em gel', resumo: 'Mais conforto no selim, para pedalar por mais tempo.' },
  { icon: 'helmet', foto: 'acc-capacetes', nome: 'Capacetes', resumo: 'Adulto e infantil, de várias cores e tamanhos.' },
];

// Demais acessórios (lista com ícones)
export const acessorios: Item[] = [
  { icon: 'lock', nome: 'Cadeados e travas', resumo: 'Para deixar a bike presa com segurança.' },
  { icon: 'light', nome: 'Faróis e lanternas', resumo: 'Para ver e ser visto à noite.' },
  { icon: 'bell', nome: 'Campainhas e retrovisores', resumo: 'Mais segurança no trânsito.' },
  { icon: 'basket', nome: 'Cestinhas e bagageiros', resumo: 'Para levar compras e bolsas.' },
  { icon: 'pump', nome: 'Bombas de ar', resumo: 'Mantenha o pneu sempre calibrado.' },
  { icon: 'drop', nome: 'Garrafas e suportes', resumo: 'Hidratação durante o pedal.' },
  { icon: 'kid', nome: 'Rodinhas laterais', resumo: 'Para quem está aprendendo.' },
  { icon: 'shield', nome: 'Luvas e óculos', resumo: 'Proteção e aderência no pedal.' },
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
