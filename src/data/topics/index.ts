import { CCNATopic } from '../../types/ccna';
import { initialConfigTopics } from './initialConfig';
import { interfaceTopics } from './interfaces';
import { ipv4Topics } from './ipv4';
import { ipv6Topics } from './ipv6';
import { vlanTopics } from './vlans';
import { trunkingTopics } from './trunking';
import { stpTopics } from './stp';
import { etherChannelTopics } from './etherchannel';
import { routingStaticTopics } from './routingStatic';
import { ospfTopics } from './ospf';
import { aclTopics } from './acl';
import { natPatTopics } from './natPat';
import { dhcpTopics } from './dhcp';
import { sshTopics } from './ssh';
import { portSecurityTopics } from './portSecurity';
import { wirelessTopics } from './wireless';
import { showCommandsTopics } from './showCommands';
import { debugCommandsTopics } from './debugCommands';
import { optimizacionTopics } from './optimizacion';

export const ALL_CCNA_TOPICS: CCNATopic[] = [
  ...initialConfigTopics,
  ...interfaceTopics,
  ...ipv4Topics,
  ...ipv6Topics,
  ...vlanTopics,
  ...trunkingTopics,
  ...stpTopics,
  ...etherChannelTopics,
  ...routingStaticTopics,
  ...ospfTopics,
  ...aclTopics,
  ...natPatTopics,
  ...dhcpTopics,
  ...sshTopics,
  ...portSecurityTopics,
  ...wirelessTopics,
  ...showCommandsTopics,
  ...debugCommandsTopics,
  ...optimizacionTopics
];

// Helper to find topic by ID
export function getTopicById(id: string): CCNATopic | undefined {
  return ALL_CCNA_TOPICS.find((topic) => topic.id === id);
}

// Helper to find topics by Category ID
export function getTopicsByCategory(categoryId: string): CCNATopic[] {
  return ALL_CCNA_TOPICS.filter((topic) => topic.categoryId === categoryId);
}

// Helper search function across topics, commands, syntax, descriptions and tags
export function searchTopics(query: string): { topic: CCNATopic; matchedIn: string }[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: { topic: CCNATopic; matchedIn: string; score: number }[] = [];

  for (const topic of ALL_CCNA_TOPICS) {
    let score = 0;
    let matchedIn = '';

    // Check title
    if (topic.title.toLowerCase().includes(q)) {
      score += 100;
      matchedIn = 'Título';
    }
    // Check tags (commands)
    else if (topic.tags.some((tag) => tag.toLowerCase().includes(q))) {
      score += 80;
      const matchedTag = topic.tags.find((t) => t.toLowerCase().includes(q)) || q;
      matchedIn = `Comando / Tag: "${matchedTag}"`;
    }
    // Check syntax & example code
    else if (topic.syntax.toLowerCase().includes(q) || topic.example.code.toLowerCase().includes(q)) {
      score += 60;
      matchedIn = 'Código Cisco IOS';
    }
    // Check parameters
    else if (topic.parameters.some((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))) {
      score += 40;
      matchedIn = 'Parámetros';
    }
    // Check verification commands
    else if (topic.verification.some((v) => v.command.toLowerCase().includes(q) || v.explanation.toLowerCase().includes(q))) {
      score += 30;
      matchedIn = 'Verificación / Show';
    }
    // Check description
    else if (topic.description.toLowerCase().includes(q)) {
      score += 20;
      matchedIn = 'Descripción';
    }

    if (score > 0) {
      results.push({ topic, matchedIn, score });
    }
  }

  return results.sort((a, b) => b.score - a.score);
}
