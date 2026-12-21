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
  whatsappLink:
    'https://wa.me/5551999866081?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.',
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

// MODELO EDITÁVEL: tratamentos típicos de clínica odontológica.
// Ajustar conforme os serviços reais da clínica.
export const tratamentos = [
  {
    titulo: 'Implantes',
    descricao:
      'Recupere a função e a confiança do sorriso com planejamento cuidadoso, do diagnóstico à prótese final.',
    icone: 'anchor',
  },
  {
    titulo: 'Ortodontia',
    descricao:
      'Alinhamento dos dentes com acompanhamento próximo em cada etapa do tratamento.',
    icone: 'align',
  },
  {
    titulo: 'Clareamento',
    descricao:
      'Sorriso mais branco com segurança, respeitando a saúde do esmalte e a sensibilidade de cada paciente.',
    icone: 'sparkles',
  },
  {
    titulo: 'Próteses',
    descricao:
      'Reabilitação oral para voltar a mastigar, falar e sorrir com conforto e naturalidade.',
    icone: 'layers',
  },
  {
    titulo: 'Clínica geral',
    descricao:
      'Prevenção, limpeza, restaurações e o cuidado contínuo que mantém sua saúde bucal em dia.',
    icone: 'shield',
  },
  {
    titulo: 'Estética do sorriso',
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
