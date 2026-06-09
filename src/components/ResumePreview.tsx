import { Mail, MapPin, Phone, GitFork, Globe2 } from 'lucide-react';
import { getDensityValue } from '../lib/resumeMetrics';
import type { ResumeDocument, ResumeItem } from '../types/resume';

interface ResumePreviewProps {
  resume: ResumeDocument;
}

const contactIcons = {
  phone: Phone,
  email: Mail,
  location: MapPin,
  website: Globe2,
  github: GitFork,
};

function ContactLine({ resume }: ResumePreviewProps) {
  const contacts = [
    ['phone', resume.profile.phone],
    ['email', resume.profile.email],
    ['location', resume.profile.location],
    ['website', resume.profile.website],
    ['github', resume.profile.github],
  ].filter(([, value]) => value);

  return (
    <div className="resume-contact">
      {contacts.map(([key, value]) => {
        const Icon = contactIcons[key as keyof typeof contactIcons];
        return (
          <span key={key}>
            <Icon size={13} />
            {value}
          </span>
        );
      })}
    </div>
  );
}

function ResumeEntry({ item }: { item: ResumeItem }) {
  const period = [item.start, item.end].filter(Boolean).join(' - ');
  return (
    <article className="resume-entry">
      <div className="entry-head">
        <div>
          {item.title && <h4>{item.title}</h4>}
          {(item.subtitle || item.meta) && <p>{[item.subtitle, item.meta].filter(Boolean).join(' · ')}</p>}
        </div>
        {period && <time>{period}</time>}
      </div>
      {item.tags.length > 0 && (
        <div className="tag-list">
          {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      )}
      {item.bullets.length > 0 && (
        <ul>
          {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
        </ul>
      )}
    </article>
  );
}

export function ResumePreview({ resume }: ResumePreviewProps) {
  const density = getDensityValue(resume.theme.density);
  return (
    <div
      className={`resume-paper template-${resume.theme.template}`}
      style={
        {
          '--accent': resume.theme.accent,
          '--font-scale': resume.theme.fontScale,
          '--density': density,
        } as React.CSSProperties
      }
    >
      <header className={`resume-hero align-${resume.theme.profileAlign}`}>
        <div className="avatar-wrap" hidden={!resume.theme.showAvatar}>
          {resume.profile.avatar ? <img src={resume.profile.avatar} alt="头像" /> : <span>{resume.profile.name.slice(0, 1)}</span>}
        </div>
        <div>
          <h1>{resume.profile.name}</h1>
          <p className="headline">{resume.profile.headline}</p>
          <ContactLine resume={resume} />
        </div>
      </header>

      <main className="resume-body">
        {resume.sections.filter((section) => section.visible).map((section) => (
          <section className="resume-section" key={section.id}>
            <h3>{section.title}</h3>
            <div className="section-content">
              {section.items.length === 0 ? <p className="empty-section">此模块暂无内容</p> : section.items.map((item) => <ResumeEntry key={item.id} item={item} />)}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
