import { assessmentSections, type AnswerValue, type AssessmentSection, type AssessmentSectionId, type Question, questions } from '../data/assessment';

export type AssessmentAnswers = Record<string, AnswerValue>;
export function visibleQuestions(answers: AssessmentAnswers): Question[] { return questions.filter(question => !question.visibleWhen || question.visibleWhen(answers)); }
export function visibleSections(answers: AssessmentAnswers): AssessmentSection[] {
  const ids = new Set(visibleQuestions(answers).map(question => question.section));
  return assessmentSections.filter(section => ids.has(section.id));
}
export function questionsInSection(section: AssessmentSectionId, answers: AssessmentAnswers) { return visibleQuestions(answers).filter(question => question.section === section); }
export function isAnswered(question: Question, answer: AnswerValue | undefined) { return answer !== undefined && answer !== '' && (!Array.isArray(answer) || answer.length > 0); }
export function isComplete(question: Question, answers: AssessmentAnswers) { return !question.required || isAnswered(question, answers[question.id]); }
export function nextUnanswered(answers: AssessmentAnswers) { return visibleQuestions(answers).find(question => !isComplete(question, answers)); }
export function completion(answers: AssessmentAnswers) { const current = visibleQuestions(answers); return { answered: current.filter(question => isComplete(question, answers)).length, total: current.length }; }
export function invalidateDependents(changedId: string, answers: AssessmentAnswers): AssessmentAnswers {
  const next = { ...answers };
  if (changedId === 'goals' && !(Array.isArray(next.goals) && next.goals.includes('digestion'))) delete next.digestiveRoutine;
  if (changedId === 'foodPreference' || changedId === 'individualContext') {
    const food = next.foodPreference;
    const routeNeeded = next.individualContext === 'review' || (Array.isArray(food) && (food.includes('guidance') || food.includes('restriction')));
    if (!routeNeeded) delete next.finalPreference;
  }
  return next;
}
export function isGuidedPath(answers: AssessmentAnswers) {
  const food = answers.foodPreference;
  return answers.individualContext === 'review' || (Array.isArray(food) && (food.includes('guidance') || food.includes('restriction')));
}
