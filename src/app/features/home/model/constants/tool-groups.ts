import { ToolGroup } from '@features/home/model/interfaces/tool-group';

export const TOOL_GROUPS: ToolGroup[] = [
  {
    category: 'Frontend',
    tools: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'SASS/SCSS', 'Bootstrap'],
  },
  { category: 'Backend', tools: ['REST APIs', 'Firebase', 'Supabase'] },
  { category: 'Design & Marketing', tools: ['Figma', 'Adobe CC', 'UI/UX design'] },
  { category: 'Tools', tools: ['Git', 'GitHub', 'VS Code', 'Node.js', 'Vite'] },
];
