import type { TemplateId } from '../types/resume';

export const templates: Array<{ id: TemplateId; name: string; description: string; vibe: string }> = [
  { id: 'aurora', name: 'Aurora 极光', description: '大色块头图，适合互联网、产品、运营', vibe: '渐变头图' },
  { id: 'executive', name: 'Executive 商务', description: '稳重单栏，适合管理、金融、咨询', vibe: '高级商务' },
  { id: 'minimal', name: 'Minimal 极简', description: 'ATS 友好，信息密度高，打印稳定', vibe: '黑白极简' },
  { id: 'folio', name: 'Folio 作品集', description: '头像强化、视觉活泼，适合设计与前端作品展示', vibe: '作品集风' },
  { id: 'timeline', name: 'Timeline 时间轴', description: '经历按时间线展示，适合经验丰富的候选人', vibe: '时间轴' },
  { id: 'sidebar', name: 'Sidebar 侧栏', description: '左侧个人信息区，右侧主经历，适合一页高密度简历', vibe: '双栏侧边' },
  { id: 'mono', name: 'Mono 工程师', description: '等宽标题与硬朗分隔，适合研发、安全、运维岗位', vibe: '技术硬核' },
  { id: 'gradient', name: 'Gradient 高级渐变', description: '柔和背景与强调卡片，适合创意、市场、产品岗位', vibe: '高级视觉' },
  { id: 'compact', name: 'Compact 高密度', description: '压缩间距与细分隔，适合内容很多但要控制页数', vibe: '高密度' },
];
