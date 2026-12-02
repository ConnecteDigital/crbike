// Dados centrais da loja. Altere aqui e o site inteiro é atualizado.
import { SITE_URL } from './url.mjs';

// Formato: 55 + DDD + número, só dígitos
const PHONE_DIGITS = '5511977357955';

export const site = {
  name: 'CR Bike Shop',
  url: SITE_URL,
  regiao: 'ABC Paulista',
  state: 'SP',
  phoneDigits: PHONE_DIGITS,
  // Exibição: (11) 97735-7955
  phoneDisplay: `(${PHONE_DIGITS.slice(2, 4)}) ${PHONE_DIGITS.slice(4, 9)}-${PHONE_DIGITS.slice(9)}`,
  tel: `tel:+${PHONE_DIGITS}`,
  horario: 'Atendimento em horário comercial',
  // Endereço da loja (mesmo do CR Chaveiro). Deixe vazio ('') até o cliente confirmar.
  endereco: {
    rua: '',
    bairro: '',
    cidade: '',
    cep: '',
  },
  // Marcas vendidas na loja (aparecem no site quando preenchidas). Ex.: ['Caloi', 'Houston']
  marcas: [] as string[],
  description:
    'Bicicletaria no ABC Paulista desde 1999: conserto e revisão de bikes com mão de obra especializada, venda de bicicletas urbanas, de passeio e infantis, acessórios e peças. Chame no WhatsApp.',
};

export const DEFAULT_WHATSAPP_MESSAGE = 'Olá! Vim pelo site da CR Bike Shop.';

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://api.whatsapp.com/send?phone=${site.phoneDigits}&text=${encodeURIComponent(message)}`;
}

// Contêiner do Google Tag Manager (ex.: 'GTM-XXXXXXX'). Vazio = sem rastreamento instalado.
export const gtmId = '';
