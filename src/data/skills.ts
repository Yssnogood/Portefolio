export interface SkillGroup {
  group: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  { group: 'Langages', items: ['Go', 'JavaScript', 'Python', 'Java', 'C', 'Rust', 'Haskell', 'PHP', 'Lua'] },
  { group: 'Web', items: ['HTML', 'CSS', 'Next.js', 'WebSocket', 'GraphQL'] },
  { group: 'Données & IA', items: ['SQLite', 'NumPy', 'LLM (Ollama)'] },
  { group: 'Outils', items: ['Git / GitHub', 'LaTeX', 'API Discord'] },
];
