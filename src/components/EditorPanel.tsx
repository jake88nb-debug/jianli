import { ArrowDown, ArrowUp, Eye, EyeOff, ImagePlus, Plus, Trash2, X } from 'lucide-react';
import { templates } from '../data/templates';
import { palettes } from '../data/palettes';
import type { Profile, ResumeDocument, ResumeItem, ResumeSection, ThemeSettings } from '../types/resume';

interface EditorPanelProps {
  resume: ResumeDocument;
  onProfileChange: (patch: Partial<Profile>) => void;
  onThemeChange: (patch: Partial<ThemeSettings>) => void;
  onSectionChange: (sectionId: string, patch: Partial<ResumeSection>) => void;
  onItemChange: (sectionId: string, itemId: string, patch: Partial<ResumeItem>) => void;
  onAddItem: (sectionId: string) => void;
  onDeleteItem: (sectionId: string, itemId: string) => void;
  onMoveSection: (sectionId: string, direction: -1 | 1) => void;
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (value: string) => void; placeholder?: string }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function TextArea({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (value: string) => void; placeholder?: string }) {
  return (
    <label className="field wide">
      <span>{label}</span>
      <textarea value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} rows={3} />
    </label>
  );
}

function readImageAsDataUrl(file: File, onDone: (value: string) => void) {
  const reader = new FileReader();
  reader.onload = () => onDone(String(reader.result ?? ''));
  reader.readAsDataURL(file);
}

export function EditorPanel({ resume, onProfileChange, onThemeChange, onSectionChange, onItemChange, onAddItem, onDeleteItem, onMoveSection }: EditorPanelProps) {
  return (
    <aside className="editor-panel">
      <section className="panel-block">
        <h2>基本信息与头像</h2>
        <div className="avatar-editor">
          <div className="avatar-preview">
            {resume.profile.avatar ? <img src={resume.profile.avatar} alt="头像预览" /> : <span>{resume.profile.name.slice(0, 1)}</span>}
          </div>
          <div className="avatar-actions">
            <label className="upload-button">
              <ImagePlus size={16} /> 上传头像/照片
              <input
                hidden
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) readImageAsDataUrl(file, (avatar) => onProfileChange({ avatar }));
                  event.currentTarget.value = '';
                }}
              />
            </label>
            <button onClick={() => onThemeChange({ showAvatar: !resume.theme.showAvatar })}>{resume.theme.showAvatar ? <EyeOff size={16} /> : <Eye size={16} />}{resume.theme.showAvatar ? '隐藏头像' : '显示头像'}</button>
            {resume.profile.avatar && <button className="danger" onClick={() => onProfileChange({ avatar: undefined })}><X size={16} /> 移除图片</button>}
            <small>支持 JPG / PNG / WebP，会以内嵌 Base64 保存到本地简历 JSON。</small>
          </div>
        </div>
        <div className="field-grid">
          <Field label="姓名" value={resume.profile.name} onChange={(name) => onProfileChange({ name })} />
          <Field label="目标岗位" value={resume.profile.headline} onChange={(headline) => onProfileChange({ headline })} />
          <Field label="手机" value={resume.profile.phone} onChange={(phone) => onProfileChange({ phone })} />
          <Field label="邮箱" value={resume.profile.email} onChange={(email) => onProfileChange({ email })} />
          <Field label="城市" value={resume.profile.location} onChange={(location) => onProfileChange({ location })} />
          <Field label="网站" value={resume.profile.website} onChange={(website) => onProfileChange({ website })} />
          <Field label="GitHub" value={resume.profile.github} onChange={(github) => onProfileChange({ github })} />
        </div>
      </section>

      <section className="panel-block">
        <h2>模板与排版</h2>
        <div className="template-grid rich">
          {templates.map((template) => (
            <button key={template.id} className={resume.theme.template === template.id ? 'selected' : ''} onClick={() => onThemeChange({ template: template.id })}>
              <i className={`template-thumb thumb-${template.id}`}><b /><b /><b /></i>
              <strong>{template.name}</strong>
              <em>{template.vibe}</em>
              <span>{template.description}</span>
            </button>
          ))}
        </div>
        <div className="palette-row">
          {palettes.map((color) => <button key={color.value} title={color.name} className={resume.theme.accent === color.value ? 'active' : ''} style={{ background: color.value }} onClick={() => onThemeChange({ accent: color.value })} />)}
          <input type="color" value={resume.theme.accent} onChange={(event) => onThemeChange({ accent: event.target.value })} />
        </div>
        <div className="field-grid compact">
          <label className="field"><span>字号</span><input type="range" min="0.88" max="1.15" step="0.01" value={resume.theme.fontScale} onChange={(event) => onThemeChange({ fontScale: Number(event.target.value) })} /></label>
          <label className="field"><span>密度</span><select value={resume.theme.density} onChange={(event) => onThemeChange({ density: event.target.value as ThemeSettings['density'] })}><option value="compact">紧凑</option><option value="comfortable">舒适</option><option value="spacious">宽松</option></select></label>
          <label className="field"><span>信息对齐</span><select value={resume.theme.profileAlign} onChange={(event) => onThemeChange({ profileAlign: event.target.value as ThemeSettings['profileAlign'] })}><option value="left">左对齐</option><option value="center">居中</option></select></label>
        </div>
      </section>

      <section className="panel-block">
        <h2>模块内容</h2>
        <div className="sections-editor">
          {resume.sections.map((section) => (
            <details key={section.id} open>
              <summary>
                <input value={section.title} onChange={(event) => onSectionChange(section.id, { title: event.target.value })} />
                <div>
                  <button onClick={() => onMoveSection(section.id, -1)}><ArrowUp size={15} /></button>
                  <button onClick={() => onMoveSection(section.id, 1)}><ArrowDown size={15} /></button>
                  <button onClick={() => onSectionChange(section.id, { visible: !section.visible })}>{section.visible ? <Eye size={15} /> : <EyeOff size={15} />}</button>
                </div>
              </summary>
              {section.items.map((item) => (
                <div className="item-editor" key={item.id}>
                  <div className="item-toolbar"><strong>条目</strong><button onClick={() => onDeleteItem(section.id, item.id)}><Trash2 size={14} /> 删除</button></div>
                  <Field label="标题" value={item.title} onChange={(title) => onItemChange(section.id, item.id, { title })} />
                  <Field label="副标题" value={item.subtitle} onChange={(subtitle) => onItemChange(section.id, item.id, { subtitle })} />
                  <Field label="补充信息" value={item.meta} onChange={(meta) => onItemChange(section.id, item.id, { meta })} />
                  <div className="two-col"><Field label="开始" value={item.start} onChange={(start) => onItemChange(section.id, item.id, { start })} /><Field label="结束" value={item.end} onChange={(end) => onItemChange(section.id, item.id, { end })} /></div>
                  <Field label="标签（逗号分隔）" value={item.tags.join(', ')} onChange={(value) => onItemChange(section.id, item.id, { tags: value.split(/[,，]/).map((tag) => tag.trim()).filter(Boolean) })} />
                  <TextArea label="要点（每行一条）" value={item.bullets.join('\n')} onChange={(value) => onItemChange(section.id, item.id, { bullets: value.split('\n').map((line) => line.trim()).filter(Boolean) })} />
                </div>
              ))}
              <button className="add-item" onClick={() => onAddItem(section.id)}><Plus size={16} /> 添加条目</button>
            </details>
          ))}
        </div>
      </section>
    </aside>
  );
}
