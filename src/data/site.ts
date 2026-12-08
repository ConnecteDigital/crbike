// Dados centrais da loja. Altere aqui e o site inteiro é atualizado.
import { SITE_URL } from './url.mjs';

// Formato: 55 + DDD + número, só dígitos
const PHONE_DIGITS = '5511962173524';

export const site = {
  name: 'CR Bike Shop',
  url: SITE_URL,
  regiao: 'ABC Paulista',
  state: 'SP',
  phoneDigits: PHONE_DIGITS,
  // Exibição: (11) 96217-3524
  phoneDisplay: `(${PHONE_DIGITS.slice(2, 4)}) ${PHONE_DIGITS.slice(4, 9)}-${PHONE_DIGITS.slice(9)}`,
  tel: `tel:+${PHONE_DIGITS}`,
  horario: 'Atendimento em horário comercial',
  // Endereço da loja (mesmo do CR Chaveiro). Deixe vazio ('') até o cliente confirmar.
  endereco: {
    rua: 'Rua dos Vianas, 2931',
    bairro: '',
    cidade: 'São Bernardo do Campo',
    cep: '09761-000',
  },
  // Marcas vendidas na loja (aparecem no site quando preenchidas). Ex.: ['Caloi', 'Houston']
  marcas: [] as string[],
  description:
    'Vendas e consertos de bike, acessórios e peças no ABC Paulista desde 1999. Lavagem e revisão com sistema leva e traz: buscamos e entregamos a sua bike em casa.',
};

// Endereço em uma linha e link do Google Maps
export const enderecoLinha = `${site.endereco.rua} - ${site.endereco.cidade} - SP, ${site.endereco.cep}`;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(enderecoLinha)}`;

export const DEFAULT_WHATSAPP_MESSAGE = 'Olá! Vim pelo site da CR Bike Shop.';

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://api.whatsapp.com/send?phone=${site.phoneDigits}&text=${encodeURIComponent(message)}`;
}

// Contêiner do Google Tag Manager (ex.: 'GTM-XXXXXXX'). Vazio = sem rastreamento instalado.
// Contêineres do Google Tag Manager carregados em todas as páginas:
// GTM-W7CKWQFQ (enviado junto com o Google Ads) e GTM-P59JZ6WM (contêiner do GTM)
export const gtmIds = ['GTM-W7CKWQFQ', 'GTM-P59JZ6WM'];
