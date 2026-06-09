import { CheckCircle2, CircleAlert } from 'lucide-react';
import { calculateResumeScore } from '../lib/resumeMetrics';
import type { ResumeDocument } from '../types/resume';

interface ScorePanelProps {
  resume: ResumeDocument;
}

export function ScorePanel({ resume }: ScorePanelProps) {
  const metrics = calculateResumeScore(resume);
  return (
    <section className="score-card">
      <div>
        <p className="eyebrow">Resume Score</p>
        <h3>{metrics.score}<span>/100</span></h3>
      </div>
      <div className="score-ring" style={{ '--score': `${metrics.score}%` } as React.CSSProperties}>
        <span>{metrics.score}</span>
      </div>
      <ul>
        {metrics.checks.map((check) => (
          <li key={check.label} className={check.passed ? 'passed' : ''}>
            {check.passed ? <CheckCircle2 size={16} /> : <CircleAlert size={16} />}
            <span>{check.label}</span>
            {!check.passed && <small>{check.hint}</small>}
          </li>
        ))}
      </ul>
    </section>
  );
}
