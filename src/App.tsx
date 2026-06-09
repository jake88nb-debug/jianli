import { ArrowLeft, Download, FileDown, FileUp, Home, Printer, Save } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { EditorPanel } from './components/EditorPanel';
import { ResumePreview } from './components/ResumePreview';
import { ScorePanel } from './components/ScorePanel';
import { createBlankResume } from './data/defaultResume';
import { nowIso } from './lib/date';
import { downloadText, readTextFile } from './lib/download';
import { createId } from './lib/id';
import { loadResumes, normalizeImportedResume, saveResumes } from './lib/storage';
import type { Profile, ResumeDocument, ResumeItem, ResumeSection, ThemeSettings } from './types/resume';

function createEmptyItem(): ResumeItem {
  return {
    id: createId('item'),
    title: '新的经历标题',
    subtitle: '机构 / 公司 / 项目',
    meta: '',
    start: '',
    end: '',
    tags: [],
    bullets: ['写下职责、动作、结果，优先使用数字量化。'],
  };
}

function touch(resume: ResumeDocument): ResumeDocument {
  return { ...resume, updatedAt: nowIso() };
}

const initialResumes = loadResumes();

export function App() {
  const [resumes, setResumes] = useState<ResumeDocument[]>(() => initialResumes);
  const [activeId, setActiveId] = useState<string | null>(() => initialResumes[0]?.id ?? null);
  const [query, setQuery] = useState('');
  const [saveState, setSaveState] = useState<'saved' | 'saving'>('saved');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeResume = useMemo(() => resumes.find((resume) => resume.id === activeId) ?? null, [resumes, activeId]);

  useEffect(() => {
    setSaveState('saving');
    const timer = window.setTimeout(() => {
      saveResumes(resumes);
      setSaveState('saved');
    }, 180);
    return () => window.clearTimeout(timer);
  }, [resumes]);

  const updateActiveResume = (updater: (resume: ResumeDocument) => ResumeDocument) => {
    setResumes((current) => current.map((resume) => (resume.id === activeId ? touch(updater(resume)) : resume)));
  };

  const createResume = () => {
    const next = createBlankResume();
    setResumes((current) => [next, ...current]);
    setActiveId(next.id);
  };

  const duplicateResume = (id: string) => {
    const source = resumes.find((resume) => resume.id === id);
    if (!source) return;
    const clone = touch({ ...source, id: createId('resume'), title: `${source.title} 副本`, createdAt: nowIso() });
    setResumes((current) => [clone, ...current]);
    setActiveId(clone.id);
  };

  const deleteResume = (id: string) => {
    if (resumes.length <= 1) return;
    if (!window.confirm('确认删除这份简历？此操作只影响本机浏览器数据。')) return;
    setResumes((current) => current.filter((resume) => resume.id !== id));
    if (activeId === id) setActiveId(resumes.find((resume) => resume.id !== id)?.id ?? null);
  };

  const exportJson = () => {
    if (!activeResume) return;
    downloadText(`${activeResume.title || 'resume'}.json`, JSON.stringify(activeResume, null, 2));
  };

  const exportHtml = () => {
    const paper = document.querySelector('.resume-paper')?.outerHTML ?? '';
    const styles = Array.from(document.querySelectorAll('style,link[rel="stylesheet"]')).map((node) => node.outerHTML).join('\n');
    downloadText(`${activeResume?.title || 'resume'}.html`, `<!doctype html><html><head><meta charset="utf-8"><title>${activeResume?.title ?? 'Resume'}</title>${styles}</head><body>${paper}</body></html>`, 'text/html');
  };

  const importJson = async (file: File) => {
    const imported = normalizeImportedResume(JSON.parse(await readTextFile(file)));
    setResumes((current) => [imported, ...current.filter((resume) => resume.id !== imported.id)]);
    setActiveId(imported.id);
  };

  if (!activeResume) {
    return <Dashboard resumes={resumes} query={query} onQueryChange={setQuery} onCreate={createResume} onOpen={setActiveId} onDuplicate={duplicateResume} onDelete={deleteResume} />;
  }

  return (
    <div className="app-shell">
      <header className="app-toolbar">
        <button className="ghost" onClick={() => setActiveId(null)}><ArrowLeft size={18} /> 首页</button>
        <label className="title-edit">
          <span>简历名称</span>
          <input value={activeResume.title} onChange={(event) => updateActiveResume((resume) => ({ ...resume, title: event.target.value }))} />
        </label>
        <span className="save-state"><Save size={16} /> {saveState === 'saved' ? '已自动保存' : '保存中'}</span>
        <div className="toolbar-actions">
          <button onClick={() => fileInputRef.current?.click()}><FileUp size={17} /> 导入</button>
          <button onClick={exportJson}><Download size={17} /> JSON</button>
          <button onClick={exportHtml}><FileDown size={17} /> HTML</button>
          <button className="primary" onClick={() => window.print()}><Printer size={17} /> 打印/PDF</button>
        </div>
        <input ref={fileInputRef} hidden type="file" accept="application/json" onChange={(event) => event.target.files?.[0] && void importJson(event.target.files[0])} />
      </header>

      <main className="workspace">
        <EditorPanel
          resume={activeResume}
          onProfileChange={(patch: Partial<Profile>) => updateActiveResume((resume) => ({ ...resume, profile: { ...resume.profile, ...patch } }))}
          onThemeChange={(patch: Partial<ThemeSettings>) => updateActiveResume((resume) => ({ ...resume, theme: { ...resume.theme, ...patch } }))}
          onSectionChange={(sectionId: string, patch: Partial<ResumeSection>) => updateActiveResume((resume) => ({ ...resume, sections: resume.sections.map((section) => (section.id === sectionId ? { ...section, ...patch } : section)) }))}
          onItemChange={(sectionId: string, itemId: string, patch: Partial<ResumeItem>) => updateActiveResume((resume) => ({ ...resume, sections: resume.sections.map((section) => section.id === sectionId ? { ...section, items: section.items.map((item) => item.id === itemId ? { ...item, ...patch } : item) } : section) }))}
          onAddItem={(sectionId: string) => updateActiveResume((resume) => ({ ...resume, sections: resume.sections.map((section) => section.id === sectionId ? { ...section, items: [...section.items, createEmptyItem()] } : section) }))}
          onDeleteItem={(sectionId: string, itemId: string) => updateActiveResume((resume) => ({ ...resume, sections: resume.sections.map((section) => section.id === sectionId ? { ...section, items: section.items.filter((item) => item.id !== itemId) } : section) }))}
          onMoveSection={(sectionId: string, direction: -1 | 1) => updateActiveResume((resume) => {
            const sections = [...resume.sections];
            const index = sections.findIndex((section) => section.id === sectionId);
            const target = index + direction;
            if (index < 0 || target < 0 || target >= sections.length) return resume;
            [sections[index], sections[target]] = [sections[target], sections[index]];
            return { ...resume, sections };
          })}
        />

        <section className="preview-stage">
          <ScorePanel resume={activeResume} />
          <div className="paper-frame">
            <ResumePreview resume={activeResume} />
          </div>
        </section>
      </main>

      <button className="floating-home" onClick={() => setActiveId(null)}><Home size={18} /></button>
    </div>
  );
}
