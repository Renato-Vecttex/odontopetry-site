// ============================================================
// DADOS DA CLÍNICA — edite aqui para adaptar o site a outro cliente.
// Dados públicos da Odonto Petry pesquisados em dez/2026.
// Itens marcados como MODELO são textos de exemplo, editáveis.
// ============================================================

export const clinica = {
  nome: 'Odonto Petry',
  slogan: 'Consultório Dentário',
  cidade: 'Gravataí/RS',
  responsavel: 'Antonio César Petry',
  cargo: 'Cirurgião-dentista',
  cro: 'CRO-RS 8247',
  endereco: 'Av. Dorival Cândido Luz de Oliveira, 8020',
  bairro: 'Bom Princípio',
  telefoneDisplay: '(51) 3490-3582',
  telefoneLink: 'tel:+555134903582',
  // WhatsApp oficial confirmado a partir do Instagram da clínica.
  whatsappDisplay: '(51) 99986-6081',
  whatsappNumero: '5551999866081',
  email: 'odontopetry@gmail.com',
  instagram: '@odontopetry',
  instagramLink: 'https://www.instagram.com/odontopetry/',
  // Horário público encontrado — confirmar/editar.
  horarios: [
    { dias: 'Segunda a sexta', horas: '8h às 18h' },
    { dias: 'Sábado e domingo', horas: 'Fechado' },
  ],
  anosExperiencia: 30,
}

// Mensagens pré-preenchidas do WhatsApp, personalizadas por botão/contexto,
// para o cliente só clicar e enviar, sem precisar digitar.
export const mensagensWhatsapp = {
  agendarAvaliacao:
    'Olá! Vi o site da Odonto Petry e gostaria de agendar uma avaliação. Podem me passar os horários disponíveis?',
  hero:
    'Olá! Conheci a Odonto Petry pelo site e gostaria de agendar uma avaliação. Podem me ajudar?',
  flutuante:
    'Olá! Estava no site da Odonto Petry e gostaria de mais informações. Podem me ajudar?',
  localizacao:
    'Olá! Vi o endereço da Odonto Petry no site e gostaria de agendar uma visita. Quais horários vocês têm disponíveis?',
  ctaFinal:
    'Olá! Vi o site da Odonto Petry e quero agendar uma avaliação sem compromisso. Podem me passar os horários disponíveis?',
}

export function whatsappLink(mensagem: string) {
  return `https://wa.me/${clinica.whatsappNumero}?text=${encodeURIComponent(mensagem)}`
}

// MODELO EDITÁVEL: tratamentos típicos de clínica odontológica.
// Ajustar conforme os serviços reais da clínica.
export const tratamentos = [
  {
    titulo: 'Implantes',
    mensagemWhatsapp:
      'Olá! Vi o site da Odonto Petry e gostaria de saber mais sobre implantes. Podem me passar informações e horários disponíveis para uma avaliação?',
    descricao:
      'Recupere a função e a confiança do sorriso com planejamento cuidadoso, do diagnóstico à prótese final.',
    icone: 'anchor',
  },
  {
    titulo: 'Ortodontia',
    mensagemWhatsapp:
      'Olá! Vi o site da Odonto Petry e gostaria de saber mais sobre ortodontia (aparelho). Podem me passar informações e horários disponíveis para uma avaliação?',
    descricao:
      'Alinhamento dos dentes com acompanhamento próximo em cada etapa do tratamento.',
    icone: 'align',
  },
  {
    titulo: 'Clareamento',
    mensagemWhatsapp:
      'Olá! Vi o site da Odonto Petry e gostaria de saber mais sobre clareamento dental. Podem me passar informações e horários disponíveis?',
    descricao:
      'Sorriso mais branco com segurança, respeitando a saúde do esmalte e a sensibilidade de cada paciente.',
    icone: 'sparkles',
  },
  {
    titulo: 'Próteses',
    mensagemWhatsapp:
      'Olá! Vi o site da Odonto Petry e gostaria de saber mais sobre próteses. Podem me passar informações e horários disponíveis para uma avaliação?',
    descricao:
      'Reabilitação oral para voltar a mastigar, falar e sorrir com conforto e naturalidade.',
    icone: 'layers',
  },
  {
    titulo: 'Clínica geral',
    mensagemWhatsapp:
      'Olá! Vi o site da Odonto Petry e gostaria de agendar uma consulta de clínica geral (limpeza, revisão e cuidados de rotina). Quais horários vocês têm disponíveis?',
    descricao:
      'Prevenção, limpeza, restaurações e o cuidado contínuo que mantém sua saúde bucal em dia.',
    icone: 'shield',
  },
  {
    titulo: 'Estética do sorriso',
    mensagemWhatsapp:
      'Olá! Vi o site da Odonto Petry e gostaria de saber mais sobre estética do sorriso. Podem me passar informações e horários disponíveis para uma avaliação?',
    descricao:
      'Harmonia entre dentes, gengiva e rosto, com resultado natural e pensado para você.',
    icone: 'smile',
  },
]

// MODELO EDITÁVEL: depoimentos de exemplo. Substituir por avaliações
// reais (ex.: Google) antes de publicar.
export const depoimentos = [
  {
    texto:
      'Atendimento atencioso do início ao fim. Explicaram cada etapa do tratamento e o resultado ficou excelente.',
    autor: 'Paciente da clínica',
    detalhe: 'Depoimento modelo — substituir',
  },
  {
    texto:
      'Ambiente acolhedor e muito profissional. Voltei a sorrir sem vergonha depois de anos.',
    autor: 'Paciente da clínica',
    detalhe: 'Depoimento modelo — substituir',
  },
  {
    texto:
      'Pontualidade, cuidado e um trabalho impecável. Recomendo de olhos fechados.',
    autor: 'Paciente da clínica',
    detalhe: 'Depoimento modelo — substituir',
  },
]
