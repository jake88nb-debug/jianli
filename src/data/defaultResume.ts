import { createId } from '../lib/id';
import { nowIso } from '../lib/date';
import type { ResumeDocument, ResumeItem, ResumeSection, SectionType } from '../types/resume';

function item(partial: Partial<ResumeItem>): ResumeItem {
  return {
    id: createId('item'),
    title: '',
    subtitle: '',
    meta: '',
    start: '',
    end: '',
    tags: [],
    bullets: [],
    ...partial,
  };
}

function section(type: SectionType, title: string, items: ResumeItem[]): ResumeSection {
  return {
    id: createId('section'),
    type,
    title,
    visible: true,
    items,
  };
}

export function createSampleResume(): ResumeDocument {
  const now = nowIso();
  return {
    schemaVersion: 1,
    id: createId('resume'),
    title: '高级前端工程师简历',
    createdAt: now,
    updatedAt: now,
    profile: {
      name: '王一鸣',
      headline: '高级前端工程师 / React & TypeScript / 可视化与工程化',
      phone: '138-0000-0000',
      email: 'hello@example.com',
      location: '上海',
      website: 'https://example.com',
      github: 'github.com/example',
    },
    theme: {
      template: 'aurora',
      accent: '#2563eb',
      fontScale: 1,
      density: 'comfortable',
      showAvatar: true,
      profileAlign: 'left',
    },
    sections: [
      section('summary', '个人优势', [
        item({
          title: '7 年前端与产品工程经验，擅长从 0 到 1 搭建复杂业务系统。',
          bullets: [
            '主导过多端设计系统、低代码平台、数据可视化大屏与企业后台建设。',
            '熟悉 React、TypeScript、Vite、性能优化、组件库治理与前端工程化。',
          ],
        }),
      ]),
      section('work', '工作经历', [
        item({
          title: '高级前端工程师',
          subtitle: '星河科技有限公司',
          meta: '核心业务平台组',
          start: '2021.06',
          end: '至今',
          tags: ['React', 'TypeScript', '微前端'],
          bullets: [
            '负责企业级 SaaS 控制台重构，将首屏加载时间从 4.8s 优化至 1.6s。',
            '沉淀 60+ 高复用业务组件，支撑 8 条产品线统一交互与视觉规范。',
            '建设 CI 质量门禁与可观测指标，线上前端故障率下降 42%。',
          ],
        }),
      ]),
      section('project', '项目经历', [
        item({
          title: '智能简历生成与评估平台',
          subtitle: '个人开源项目',
          meta: '负责人',
          start: '2025.01',
          end: '2025.05',
          tags: ['Vite', 'Local-first', 'Print CSS'],
          bullets: [
            '实现本地优先的数据模型、实时预览、模板系统与 JSON 备份恢复。',
            '设计 ATS 检查、完成度评分、打印分页和静态 HTML 导出能力。',
          ],
        }),
      ]),
      section('education', '教育背景', [
        item({
          title: '软件工程 本科',
          subtitle: '某某大学',
          meta: 'GPA 3.8 / 4.0',
          start: '2014.09',
          end: '2018.06',
          bullets: ['主修数据结构、操作系统、计算机网络、数据库系统。'],
        }),
      ]),
      section('skills', '专业技能', [
        item({
          title: '核心技能',
          tags: ['React', 'TypeScript', 'Vite', 'Node.js', '性能优化', '组件库', '可视化'],
          bullets: ['具备大型前端项目架构设计、质量治理、跨团队协作与交付经验。'],
        }),
      ]),
      section('awards', '奖项与证书', [
        item({ title: '公司年度技术影响力奖', subtitle: '星河科技', meta: 'Top 5%', start: '2024', end: '' }),
      ]),
    ],
  };
}

export function createBlankResume(): ResumeDocument {
  const resume = createSampleResume();
  resume.id = createId('resume');
  resume.title = '未命名简历';
  resume.profile = {
    name: '你的姓名',
    headline: '目标岗位 / 核心能力关键词',
    phone: '',
    email: '',
    location: '',
    website: '',
    github: '',
  };
  resume.sections = resume.sections.map((entry) => ({ ...entry, id: createId('section'), items: [] }));
  return resume;
}
