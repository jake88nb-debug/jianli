import { createSampleResume } from '../data/defaultResume';
import type { ResumeDocument } from '../types/resume';

const STORAGE_KEY = 'resume-forge.documents.v1';

export function loadResumes(): ResumeDocument[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [createSampleResume()];
    const parsed = JSON.parse(raw) as ResumeDocument[];
    return Array.isArray(parsed) && parsed.length ? parsed : [createSampleResume()];
  } catch {
    return [createSampleResume()];
  }
}

export function saveResumes(resumes: ResumeDocument[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(resumes));
}

export function normalizeImportedResume(value: unknown): ResumeDocument {
  const resume = value as ResumeDocument;
  if (!resume || resume.schemaVersion !== 1 || !resume.profile || !Array.isArray(resume.sections)) {
    throw new Error('导入文件不是有效的 Resume Forge 简历 JSON');
  }
  return {
    ...resume,
    id: resume.id || crypto.randomUUID(),
    title: resume.title || '导入的简历',
    updatedAt: new Date().toISOString(),
    theme: {
      template: resume.theme?.template ?? 'aurora',
      accent: resume.theme?.accent ?? '#2563eb',
      fontScale: resume.theme?.fontScale ?? 1,
      density: resume.theme?.density ?? 'comfortable',
      showAvatar: resume.theme?.showAvatar ?? true,
      profileAlign: resume.theme?.profileAlign ?? 'left',
    },
  };
}
