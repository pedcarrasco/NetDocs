export interface ParameterExplanation {
  name: string;
  description: string;
  exampleValue?: string;
}

export interface CommandVerification {
  command: string;
  explanation: string;
  sampleOutput?: string;
}

export interface CommandDeletion {
  command: string;
  explanation: string;
}

export interface TopicNote {
  type: 'tip' | 'warning' | 'error' | 'note';
  title: string;
  content: string;
}

export interface CCNATopic {
  id: string; // e.g., 'routing-static-routes'
  categoryId: string; // e.g., 'routing-static'
  title: string; // e.g., 'Rutas Estáticas IPv4'
  categoryName: string; // e.g., 'Routing Estático'
  domain: string; // e.g., '3.0 IP Connectivity'
  description: string;
  syntax: string;
  example: {
    title?: string;
    code: string;
    explanation?: string;
  };
  parameters: ParameterExplanation[];
  verification: CommandVerification[];
  deletion: CommandDeletion[];
  notes: TopicNote[];
  tags: string[]; // Keywords for search e.g. ['ip route', 'gateway', 'distance', 'floating']
}

export interface CCNACategory {
  id: string;
  name: string;
  icon: string;
  domain: string;
  description: string;
  topicCount?: number;
}
