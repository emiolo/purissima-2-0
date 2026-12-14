import { Check, ChevronRight, CircleHelp, Minus, Plus } from 'lucide-react';
import type { AnswerValue, AssessmentSection, Question } from '../data/assessment';

export function ChapterProgress({ sections, current, answers, completedSections }: { sections: AssessmentSection[]; current: AssessmentSection['id']; answers: number; completedSections: Set<string> }) {
  const index = Math.max(0, sections.findIndex(section => section.id === current));
  return <nav className="assessment-progress" aria-label="Progresso da avaliação"><div className="assessment-progress-copy"><span>{sections[index]?.title}</span><strong>Etapa {index + 1} de {sections.length}</strong></div><div className="chapter-rail" aria-hidden="true">{sections.map((section, itemIndex) => <span className={section.id === current ? 'current' : completedSections.has(section.id) ? 'done' : ''} key={section.id}><i>{completedSections.has(section.id) ? <Check size={13} /> : itemIndex + 1}</i><b>{section.shortTitle}</b></span>)}</div><small>{answers} interação{answers === 1 ? '' : 'ões'} respondida{answers === 1 ? '' : 's'} nesta demonstração</small></nav>;
}

export function QuestionCard({ question, value, onChange, onHelp }: { question: Question; value?: AnswerValue; onChange: (value: AnswerValue) => void; onHelp: () => void }) {
  const multiple = question.kind === 'multiple';
  const selected = (candidate: string) => Array.isArray(value) ? value.includes(candidate) : value === candidate;
  const toggle = (candidate: string) => {
    if (!multiple) return onChange(candidate);
    const current = Array.isArray(value) ? value : [];
    onChange(current.includes(candidate) ? current.filter(item => item !== candidate) : [...current.filter(item => item !== 'none'), candidate]);
  };
  return <article className="question-card"><div className="question-head"><div><p className="eyebrow">Pergunta da sua jornada</p><h1>{question.title}</h1>{question.description && <p>{question.description}</p>}</div><button className="icon-button" aria-label="Entender por que esta pergunta é feita" onClick={onHelp}><CircleHelp size={20}/></button></div>
    {question.kind === 'scale' && <div className="scale-field" role="group" aria-label={question.title}><div className="scale-value"><strong>{typeof value === 'number' ? value : '—'}</strong><span>de {question.max}</span></div><input type="range" min={question.min} max={question.max} value={typeof value === 'number' ? value : question.min} aria-valuetext={typeof value === 'number' ? `${value} de ${question.max}` : 'Sem resposta'} onChange={event => onChange(Number(event.target.value))}/><div className="scale-labels"><span>Quero olhar isso com atenção</span><span>Está alinhado à minha rotina</span></div><div className="scale-numbers">{Array.from({ length: (question.max || 10) - (question.min || 0) + 1 }, (_, index) => (question.min || 0) + index).map(number => <button className={value === number ? 'selected' : ''} key={number} onClick={() => onChange(number)}>{number}</button>)}</div></div>}
    {question.kind === 'number' && <label className="number-field"><span>Informe um valor</span><input type="number" inputMode="decimal" value={typeof value === 'number' ? value : ''} onChange={event => onChange(Number(event.target.value))}/><b>{question.unit}</b></label>}
    {(question.kind === 'single' || question.kind === 'multiple') && <div className="answer-options" role={multiple ? 'group' : 'radiogroup'}>{question.options?.map(option => <button type="button" key={option.value} className={selected(option.value) ? 'selected' : ''} aria-pressed={selected(option.value)} onClick={() => toggle(option.value)}><span className="choice-mark">{selected(option.value) ? <Check size={17}/> : multiple ? <Plus size={17}/> : null}</span><span><strong>{option.label}</strong>{option.description && <small>{option.description}</small>}</span><ChevronRight className="choice-arrow" size={18}/></button>)}</div>}
  </article>;
}

export function HealthDimension({ label, detail, score, expanded, onToggle }: { label: string; detail: string; score: string; expanded: boolean; onToggle: () => void }) {
  return <article className="health-dimension"><button onClick={onToggle} aria-expanded={expanded}><span className="dimension-score">{score}</span><span><strong>{label}</strong><small>Leitura demonstrativa</small></span>{expanded ? <Minus size={18}/> : <Plus size={18}/>}</button>{expanded && <p>{detail} <em>Conteúdo demonstrativo, sem caráter diagnóstico.</em></p>}</article>;
}
