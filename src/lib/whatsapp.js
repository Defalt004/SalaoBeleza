// Links do WhatsApp com mensagem pronta. Nada passa por servidor.
import { WHATSAPP_NUMBER } from '../config/site.js';

export function whatsappUrl(number, text) {
  const digitos = String(number ?? '').replace(/\D/g, '');
  return `https://wa.me/${digitos}?text=${encodeURIComponent(text ?? '')}`;
}

const ABERTURA = 'Olá! Vi o site do Fio de Luz e quero marcar';
const FECHO = 'Quais horários vocês têm?';

export const mensagemServico = (nome) => `${ABERTURA} ${nome}. ${FECHO}`;
export const mensagemGeral = () => `${ABERTURA} um horário. ${FECHO}`;

export const hrefServico = (nome) => whatsappUrl(WHATSAPP_NUMBER, mensagemServico(nome));
export const hrefGeral = () => whatsappUrl(WHATSAPP_NUMBER, mensagemGeral());
