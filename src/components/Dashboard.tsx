import { Copy, FilePlus2, GitFork, Search, Trash2 } from 'lucide-react';
import { formatDateTime } from '../lib/date';
import type { ResumeDocument } from '../types/resume';

interface DashboardProps {
  resumes: ResumeDocument[];
  query: string;
  onQueryChange: (value: string) => void;
  onCreate: () => void;
  onOpen: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
}

export function Dashboard({ resumes, query, onQueryChange, onCreate, onOpen, onDuplicate, onDelete }: DashboardProps) {
  const filtered = resumes.filter((resume) => `${resume.title} ${resume.profile.name} ${resume.profile.headline}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="dashboard">
      <nav className="top-nav">
        <div className="brand-mark">RF</div>
        <span>Resume Forge</span>
        <a href="https://github.com/" target="_blank" rel="noreferrer"><GitFork size={18} /> GitHub Ready</a>
      </nav>

      <section className="hero-panel">
        <div>
          <p className="eyebrow">Local-first Resume Studio</p>
          <h1>更漂亮、更专业、更适合开源维护的简历工坊</h1>
          <p>实时预览、多模板、完成度评分、ATS 检查、JSON 备份、浏览器 PDF 打印。数据默认保存在本机浏览器。</p>
          <div className="hero-actions">
            <button className="primary" onClick={onCreate}><FilePlus2 size={18} /> 创建新简历</button>
            <button onClick={() => window.print()}>查看打印效果</button>
          </div>
        </div>
        <div className="hero-metrics">
          <strong>3</strong><span>高级模板</span>
          <strong>10+</strong><span>模块类型</span>
          <strong>100%</strong><span>本地存储</span>
        </div>
      </section>

      <div className="dashboard-toolbar">
        <label className="search-box"><Search size={18} /><input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="搜索简历、姓名、岗位" /></label>
      </div>

      <section className="resume-grid">
        {filtered.map((resume) => (
          <article className="resume-card" key={resume.id}>
            <button className="card-main" onClick={() => onOpen(resume.id)}>
              <span className="card-accent" style={{ background: resume.theme.accent }} />
              <h3>{resume.title}</h3>
              <p>{resume.profile.name} · {resume.profile.headline}</p>
              <small>最近编辑：{formatDateTime(resume.updatedAt)}</small>
            </button>
            <div className="card-actions">
              <button onClick={() => onDuplicate(resume.id)}><Copy size={16} /> 复制</button>
              <button className="danger" onClick={() => onDelete(resume.id)}><Trash2 size={16} /> 删除</button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
