// Types
export interface Automation {
  id: string;
  name: string;
  description: string;
  trigger: string;
  response: string;
  isActive: boolean;
  responseCount: number;
  lastTriggered: string | null;
  createdAt: string;
}

export interface Keyword {
  id: string;
  keyword: string;
  automationId: string;
  automationName: string;
  matchType: 'exact' | 'contains' | 'startsWith';
  isActive: boolean;
  hitCount: number;
}

export interface Template {
  id: string;
  name: string;
  content: string;
  category: string;
  variables: string[];
  usageCount: number;
  createdAt: string;
}

export interface Message {
  id: string;
  contactName: string;
  contactPhone: string;
  content: string;
  type: 'sent' | 'received';
  timestamp: string;
  isAutomated: boolean;
  automationId?: string;
}

export interface Conversation {
  id: string;
  contactName: string;
  contactPhone: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isAutomated: boolean;
  messages: Message[];
}

export interface DashboardStats {
  totalMessages: number;
  automatedResponses: number;
  activeAutomations: number;
  responseRate: number;
  avgResponseTime: string;
  topKeywords: { keyword: string; count: number }[];
}

// Dashboard Stats
export const dashboardStats: DashboardStats = {
  totalMessages: 12847,
  automatedResponses: 9635,
  activeAutomations: 24,
  responseRate: 98.5,
  avgResponseTime: '< 1s',
  topKeywords: [
    { keyword: 'preço', count: 1245 },
    { keyword: 'horário', count: 987 },
    { keyword: 'endereço', count: 756 },
    { keyword: 'promoção', count: 543 },
    { keyword: 'cardápio', count: 421 },
  ],
};

// Automations
export const automations: Automation[] = [
  {
    id: '1',
    name: 'Boas-vindas',
    description: 'Mensagem automática de boas-vindas para novos contatos',
    trigger: 'Primeiro contato',
    response: 'Olá! Bem-vindo(a) à nossa empresa! Como posso ajudá-lo(a) hoje?',
    isActive: true,
    responseCount: 3456,
    lastTriggered: '2026-03-18T10:30:00',
    createdAt: '2026-01-15T08:00:00',
  },
  {
    id: '2',
    name: 'Horário de Funcionamento',
    description: 'Resposta automática sobre horários',
    trigger: 'Palavras-chave: horário, funcionamento, abre, fecha',
    response: 'Nosso horário de funcionamento é de segunda a sexta, das 8h às 18h, e sábados das 9h às 13h.',
    isActive: true,
    responseCount: 2341,
    lastTriggered: '2026-03-18T09:45:00',
    createdAt: '2026-01-20T10:00:00',
  },
  {
    id: '3',
    name: 'Informações de Preço',
    description: 'Resposta sobre preços e valores',
    trigger: 'Palavras-chave: preço, valor, quanto custa, orçamento',
    response: 'Para informações sobre preços, por favor acesse nosso catálogo em: www.exemplo.com/catalogo ou aguarde um de nossos atendentes.',
    isActive: true,
    responseCount: 1876,
    lastTriggered: '2026-03-18T11:00:00',
    createdAt: '2026-02-01T14:00:00',
  },
  {
    id: '4',
    name: 'Localização',
    description: 'Endereço e como chegar',
    trigger: 'Palavras-chave: endereço, localização, onde fica, como chegar',
    response: 'Estamos localizados na Rua Exemplo, 123 - Centro. Veja no mapa: https://maps.google.com/exemplo',
    isActive: true,
    responseCount: 1234,
    lastTriggered: '2026-03-17T16:30:00',
    createdAt: '2026-02-05T09:00:00',
  },
  {
    id: '5',
    name: 'Fora do Horário',
    description: 'Mensagem quando fora do expediente',
    trigger: 'Mensagem recebida fora do horário',
    response: 'Olá! Recebemos sua mensagem, mas estamos fora do horário de atendimento. Retornaremos assim que possível!',
    isActive: true,
    responseCount: 987,
    lastTriggered: '2026-03-17T22:15:00',
    createdAt: '2026-02-10T11:00:00',
  },
  {
    id: '6',
    name: 'Promoções',
    description: 'Informações sobre promoções ativas',
    trigger: 'Palavras-chave: promoção, desconto, oferta',
    response: 'Confira nossas promoções da semana! Descontos de até 30% em produtos selecionados. Acesse: www.exemplo.com/promocoes',
    isActive: false,
    responseCount: 543,
    lastTriggered: '2026-03-15T14:00:00',
    createdAt: '2026-02-15T16:00:00',
  },
];

// Keywords
export const keywords: Keyword[] = [
  { id: '1', keyword: 'horário', automationId: '2', automationName: 'Horário de Funcionamento', matchType: 'contains', isActive: true, hitCount: 456 },
  { id: '2', keyword: 'funcionamento', automationId: '2', automationName: 'Horário de Funcionamento', matchType: 'contains', isActive: true, hitCount: 234 },
  { id: '3', keyword: 'abre', automationId: '2', automationName: 'Horário de Funcionamento', matchType: 'contains', isActive: true, hitCount: 189 },
  { id: '4', keyword: 'fecha', automationId: '2', automationName: 'Horário de Funcionamento', matchType: 'contains', isActive: true, hitCount: 145 },
  { id: '5', keyword: 'preço', automationId: '3', automationName: 'Informações de Preço', matchType: 'contains', isActive: true, hitCount: 678 },
  { id: '6', keyword: 'valor', automationId: '3', automationName: 'Informações de Preço', matchType: 'contains', isActive: true, hitCount: 432 },
  { id: '7', keyword: 'quanto custa', automationId: '3', automationName: 'Informações de Preço', matchType: 'contains', isActive: true, hitCount: 321 },
  { id: '8', keyword: 'orçamento', automationId: '3', automationName: 'Informações de Preço', matchType: 'contains', isActive: true, hitCount: 198 },
  { id: '9', keyword: 'endereço', automationId: '4', automationName: 'Localização', matchType: 'contains', isActive: true, hitCount: 567 },
  { id: '10', keyword: 'localização', automationId: '4', automationName: 'Localização', matchType: 'contains', isActive: true, hitCount: 234 },
  { id: '11', keyword: 'promoção', automationId: '6', automationName: 'Promoções', matchType: 'contains', isActive: false, hitCount: 321 },
  { id: '12', keyword: 'desconto', automationId: '6', automationName: 'Promoções', matchType: 'contains', isActive: false, hitCount: 198 },
];

// Templates
export const templates: Template[] = [
  {
    id: '1',
    name: 'Boas-vindas Padrão',
    content: 'Olá {{nome}}! Bem-vindo(a) à {{empresa}}! Como posso ajudá-lo(a) hoje?',
    category: 'Saudação',
    variables: ['nome', 'empresa'],
    usageCount: 1234,
    createdAt: '2026-01-10T08:00:00',
  },
  {
    id: '2',
    name: 'Confirmação de Pedido',
    content: 'Seu pedido #{{numero_pedido}} foi confirmado! Previsão de entrega: {{data_entrega}}. Obrigado pela preferência!',
    category: 'Pedidos',
    variables: ['numero_pedido', 'data_entrega'],
    usageCount: 876,
    createdAt: '2026-01-15T10:00:00',
  },
  {
    id: '3',
    name: 'Agradecimento',
    content: 'Obrigado por entrar em contato, {{nome}}! Foi um prazer atendê-lo(a). Qualquer dúvida, estamos à disposição!',
    category: 'Encerramento',
    variables: ['nome'],
    usageCount: 654,
    createdAt: '2026-01-20T14:00:00',
  },
  {
    id: '4',
    name: 'Lembrete de Agendamento',
    content: 'Olá {{nome}}! Lembramos que você tem um agendamento para {{data}} às {{horario}}. Confirma sua presença?',
    category: 'Agendamento',
    variables: ['nome', 'data', 'horario'],
    usageCount: 432,
    createdAt: '2026-02-01T09:00:00',
  },
  {
    id: '5',
    name: 'Pesquisa de Satisfação',
    content: 'Olá {{nome}}! Como foi sua experiência conosco? Responda de 1 a 5, sendo 5 excelente.',
    category: 'Feedback',
    variables: ['nome'],
    usageCount: 321,
    createdAt: '2026-02-10T11:00:00',
  },
];

// Conversations
export const conversations: Conversation[] = [
  {
    id: '1',
    contactName: 'Maria Silva',
    contactPhone: '+55 11 98765-4321',
    lastMessage: 'Obrigada pelas informações!',
    lastMessageTime: '2026-03-18T11:30:00',
    unreadCount: 0,
    isAutomated: false,
    messages: [
      { id: '1-1', contactName: 'Maria Silva', contactPhone: '+55 11 98765-4321', content: 'Olá, qual o horário de funcionamento?', type: 'received', timestamp: '2026-03-18T11:00:00', isAutomated: false },
      { id: '1-2', contactName: 'Maria Silva', contactPhone: '+55 11 98765-4321', content: 'Nosso horário de funcionamento é de segunda a sexta, das 8h às 18h, e sábados das 9h às 13h.', type: 'sent', timestamp: '2026-03-18T11:00:05', isAutomated: true, automationId: '2' },
      { id: '1-3', contactName: 'Maria Silva', contactPhone: '+55 11 98765-4321', content: 'E o endereço?', type: 'received', timestamp: '2026-03-18T11:15:00', isAutomated: false },
      { id: '1-4', contactName: 'Maria Silva', contactPhone: '+55 11 98765-4321', content: 'Estamos localizados na Rua Exemplo, 123 - Centro. Veja no mapa: https://maps.google.com/exemplo', type: 'sent', timestamp: '2026-03-18T11:15:03', isAutomated: true, automationId: '4' },
      { id: '1-5', contactName: 'Maria Silva', contactPhone: '+55 11 98765-4321', content: 'Obrigada pelas informações!', type: 'received', timestamp: '2026-03-18T11:30:00', isAutomated: false },
    ],
  },
  {
    id: '2',
    contactName: 'João Santos',
    contactPhone: '+55 11 91234-5678',
    lastMessage: 'Quanto custa o produto X?',
    lastMessageTime: '2026-03-18T10:45:00',
    unreadCount: 1,
    isAutomated: true,
    messages: [
      { id: '2-1', contactName: 'João Santos', contactPhone: '+55 11 91234-5678', content: 'Boa tarde!', type: 'received', timestamp: '2026-03-18T10:30:00', isAutomated: false },
      { id: '2-2', contactName: 'João Santos', contactPhone: '+55 11 91234-5678', content: 'Olá! Bem-vindo(a) à nossa empresa! Como posso ajudá-lo(a) hoje?', type: 'sent', timestamp: '2026-03-18T10:30:02', isAutomated: true, automationId: '1' },
      { id: '2-3', contactName: 'João Santos', contactPhone: '+55 11 91234-5678', content: 'Quanto custa o produto X?', type: 'received', timestamp: '2026-03-18T10:45:00', isAutomated: false },
    ],
  },
  {
    id: '3',
    contactName: 'Ana Oliveira',
    contactPhone: '+55 21 99876-5432',
    lastMessage: 'Vocês têm promoção?',
    lastMessageTime: '2026-03-18T09:20:00',
    unreadCount: 2,
    isAutomated: false,
    messages: [
      { id: '3-1', contactName: 'Ana Oliveira', contactPhone: '+55 21 99876-5432', content: 'Oi, tudo bem?', type: 'received', timestamp: '2026-03-18T09:00:00', isAutomated: false },
      { id: '3-2', contactName: 'Ana Oliveira', contactPhone: '+55 21 99876-5432', content: 'Vocês têm promoção?', type: 'received', timestamp: '2026-03-18T09:20:00', isAutomated: false },
    ],
  },
  {
    id: '4',
    contactName: 'Carlos Mendes',
    contactPhone: '+55 31 98765-1234',
    lastMessage: 'Perfeito, muito obrigado!',
    lastMessageTime: '2026-03-17T18:30:00',
    unreadCount: 0,
    isAutomated: false,
    messages: [
      { id: '4-1', contactName: 'Carlos Mendes', contactPhone: '+55 31 98765-1234', content: 'Vocês fazem entrega?', type: 'received', timestamp: '2026-03-17T18:00:00', isAutomated: false },
      { id: '4-2', contactName: 'Carlos Mendes', contactPhone: '+55 31 98765-1234', content: 'Sim, fazemos entregas para toda a região! Taxa de entrega a partir de R$ 5,00.', type: 'sent', timestamp: '2026-03-17T18:10:00', isAutomated: false },
      { id: '4-3', contactName: 'Carlos Mendes', contactPhone: '+55 31 98765-1234', content: 'Perfeito, muito obrigado!', type: 'received', timestamp: '2026-03-17T18:30:00', isAutomated: false },
    ],
  },
  {
    id: '5',
    contactName: 'Fernanda Costa',
    contactPhone: '+55 41 97654-3210',
    lastMessage: 'Olá! Recebemos sua mensagem, mas estamos fora do horário de atendimento. Retornaremos assim que possível!',
    lastMessageTime: '2026-03-17T22:15:00',
    unreadCount: 0,
    isAutomated: true,
    messages: [
      { id: '5-1', contactName: 'Fernanda Costa', contactPhone: '+55 41 97654-3210', content: 'Oi, vocês estão abertos?', type: 'received', timestamp: '2026-03-17T22:15:00', isAutomated: false },
      { id: '5-2', contactName: 'Fernanda Costa', contactPhone: '+55 41 97654-3210', content: 'Olá! Recebemos sua mensagem, mas estamos fora do horário de atendimento. Retornaremos assim que possível!', type: 'sent', timestamp: '2026-03-17T22:15:05', isAutomated: true, automationId: '5' },
    ],
  },
];

// Recent Activity for Dashboard
export const recentActivity = [
  { type: 'automation', message: 'Automação "Boas-vindas" respondeu a Maria Silva', time: '2 min atrás' },
  { type: 'message', message: 'Nova mensagem de João Santos', time: '15 min atrás' },
  { type: 'automation', message: 'Automação "Horário" respondeu a Pedro Lima', time: '32 min atrás' },
  { type: 'keyword', message: 'Palavra-chave "preço" foi acionada 5 vezes', time: '1 hora atrás' },
  { type: 'automation', message: 'Automação "Localização" foi ativada', time: '2 horas atrás' },
];

// Helper functions
export function formatPhoneNumber(phone: string): string {
  return phone.replace(/(\+55\s?)(\d{2})(\s?)(\d{5})(-?)(\d{4})/, '+55 ($2) $4-$6');
}

export function formatDateTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Agora';
  if (diffMins < 60) return `${diffMins} min`;
  if (diffHours < 24) return `${diffHours}h`;
  return `${diffDays}d`;
}
