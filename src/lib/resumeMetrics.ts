import type { ResumeDocument, ResumeScore } from '../types/resume';

export function calculateResumeScore(resume: ResumeDocument): ResumeScore {
  const visibleSections = resume.sections.filter((section) => section.visible);
  const bulletCount = visibleSections.flatMap((section) => section.items).reduce((sum, item) => sum + item.bullets.length, 0);
  const projectOrWorkCount = visibleSections
    .filter((section) => section.type === 'project' || section.type === 'work')
    .reduce((sum, section) => sum + section.items.length, 0);

  const checks = [
    { label: '姓名与目标岗位', passed: Boolean(resume.profile.name && resume.profile.headline), hint: '补全姓名和一句清晰的定位' },
    { label: '联系方式', passed: Boolean(resume.profile.phone || resume.profile.email), hint: '至少填写手机号或邮箱' },
    { label: '核心经历', passed: projectOrWorkCount >= 2, hint: '建议至少包含 2 段工作/项目经历' },
    { label: '量化描述', passed: /\d|%|倍|万|小时|天/.test(JSON.stringify(resume.sections)), hint: '经历中加入数字、规模或结果' },
    { label: '技能关键词', passed: resume.sections.some((section) => section.type === 'skills' && section.items.some((item) => item.tags.length >= 5)), hint: '技能模块建议提供 5 个以上关键词' },
    { label: '内容丰满度', passed: bulletCount >= 8, hint: '建议至少 8 条要点支撑经历' },
  ];

  return {
    checks,
    score: Math.round((checks.filter((check) => check.passed).length / checks.length) * 100),
  };
}

export function getDensityValue(density: ResumeDocument['theme']['density']): number {
  return density === 'compact' ? 0.82 : density === 'spacious' ? 1.18 : 1;
}
