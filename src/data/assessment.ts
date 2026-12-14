export type AssessmentSectionId = 'about' | 'food' | 'digestive' | 'movement' | 'rest' | 'wellbeing' | 'individual' | 'adjustments';
export type AssessmentSection = { id: AssessmentSectionId; title: string; shortTitle: string; intro: string; icon: string };
export type AnswerValue = string | string[] | number;
export type QuestionKind = 'single' | 'multiple' | 'scale' | 'number';
export type Question = {
  id: string; section: AssessmentSectionId; title: string; description?: string; kind: QuestionKind; required?: boolean; options?: { value: string; label: string; description?: string }[]; min?: number; max?: number; unit?: string; visibleWhen?: (answers: Record<string, AnswerValue>) => boolean;
};

export const assessmentSections: AssessmentSection[] = [
  { id: 'about', title: 'Vamos conhecer você', shortTitle: 'Você', intro: 'Começamos com o contexto que organiza esta demonstração.', icon: '◎' },
  { id: 'food', title: 'Sua alimentação', shortTitle: 'Alimentação', intro: 'Agora, alguns hábitos que ajudam a personalizar a jornada.', icon: '◒' },
  { id: 'digestive', title: 'Seu equilíbrio digestivo', shortTitle: 'Digestivo', intro: 'Este capítulo só aparece quando é relevante ao caminho demonstrativo.', icon: '◌' },
  { id: 'movement', title: 'Seu movimento', shortTitle: 'Movimento', intro: 'Vamos olhar sua rotina de movimento de forma simples.', icon: '↗' },
  { id: 'rest', title: 'Seu descanso', shortTitle: 'Descanso', intro: 'Seu descanso faz parte da sua rotina de bem-estar.', icon: '☾' },
  { id: 'wellbeing', title: 'Seu bem-estar', shortTitle: 'Bem-estar', intro: 'Uma visão ampla e não diagnóstica da sua rotina.', icon: '✦' },
  { id: 'individual', title: 'Sua saúde individual', shortTitle: 'Individual', intro: 'Apenas o contexto necessário para direcionar a próxima etapa.', icon: '◈' },
  { id: 'adjustments', title: 'Ajustes finais', shortTitle: 'Ajustes', intro: 'Finalizamos somente o que for necessário para este caminho.', icon: '✓' },
];

export const questions: Question[] = [
  { id: 'assessmentFor', section: 'about', title: 'Para quem é esta avaliação?', description: 'A pessoa avaliada pode ser diferente de quem faz a compra.', kind: 'single', required: true, options: [
    { value: 'self', label: 'Para mim', description: 'Sou a pessoa avaliada' },
    { value: 'registered', label: 'Para uma pessoa já cadastrada', description: 'Usar um perfil demonstrativo' },
    { value: 'other', label: 'Para outra pessoa', description: 'Comprador e pessoa avaliada podem ser diferentes' },
  ] },
  { id: 'goals', section: 'about', title: 'O que você gostaria de priorizar agora?', description: 'Você pode selecionar mais de uma opção.', kind: 'multiple', required: true, options: [
    { value: 'nutrition', label: 'Rotina nutricional' }, { value: 'digestion', label: 'Conforto digestivo' }, { value: 'movement', label: 'Movimento e energia' }, { value: 'rest', label: 'Descanso e rotina' }, { value: 'wellbeing', label: 'Bem-estar geral' },
  ] },
  { id: 'foodRoutine', section: 'food', title: 'Como você descreveria sua rotina de alimentação?', kind: 'single', required: true, options: [
    { value: 'structured', label: 'Já tenho uma rotina organizada' }, { value: 'variable', label: 'Varia bastante durante a semana' }, { value: 'starting', label: 'Quero começar com mais clareza' },
  ] },
  { id: 'foodPreference', section: 'food', title: 'Existe alguma preferência alimentar que você queira considerar?', description: 'Esta resposta demonstrativa não define elegibilidade clínica.', kind: 'multiple', required: true, options: [
    { value: 'none', label: 'Nenhuma preferência específica' }, { value: 'plant', label: 'Preferência por alimentação vegetal' }, { value: 'restriction', label: 'Tenho uma restrição a considerar' }, { value: 'guidance', label: 'Prefiro receber orientação antes de continuar' },
  ] },
  { id: 'digestiveRoutine', section: 'digestive', title: 'Como está seu conforto digestivo na rotina?', description: 'Use a alternativa que melhor representa sua percepção geral.', kind: 'single', required: true, visibleWhen: answers => includes(answers.goals, 'digestion'), options: [
    { value: 'comfortable', label: 'Está confortável na maior parte do tempo' }, { value: 'sometimes', label: 'Oscila em alguns momentos' }, { value: 'wantToUnderstand', label: 'Quero entender melhor este tema' },
  ] },
  { id: 'movementRoutine', section: 'movement', title: 'Como o movimento aparece na sua semana?', kind: 'single', required: true, options: [
    { value: 'regular', label: 'Faz parte da minha rotina' }, { value: 'occasional', label: 'Acontece de vez em quando' }, { value: 'starting', label: 'Estou recomeçando ou começando agora' },
  ] },
  { id: 'restQuality', section: 'rest', title: 'Como você percebe seu descanso atualmente?', description: '0 significa “quero olhar isso com mais atenção”; 10 significa “está alinhado à minha rotina”.', kind: 'scale', required: true, min: 0, max: 10 },
  { id: 'wellbeingRoutine', section: 'wellbeing', title: 'Como está seu espaço de bem-estar na rotina?', kind: 'single', required: true, options: [
    { value: 'present', label: 'Tenho conseguido cuidar disso' }, { value: 'variable', label: 'Varia ao longo da semana' }, { value: 'priority', label: 'Quero tornar isso uma prioridade' },
  ] },
  { id: 'individualContext', section: 'individual', title: 'Você precisa de uma avaliação complementar antes de seguir?', description: 'Não solicitamos detalhes de saúde nesta demonstração.', kind: 'single', required: true, options: [
    { value: 'no', label: 'Não, posso continuar' }, { value: 'review', label: 'Sim, preciso de uma orientação' }, { value: 'unsure', label: 'Não tenho certeza' },
  ] },
  { id: 'finalPreference', section: 'adjustments', title: 'Como você prefere continuar?', description: 'O caminho abaixo demonstra a aplicação de uma regra aprovada; a regra real depende de homologação.', kind: 'single', required: true, visibleWhen: answers => answers.individualContext === 'review' || includes(answers.foodPreference, 'guidance') || includes(answers.foodPreference, 'restriction'), options: [
    { value: 'mapOnly', label: 'Ver somente meu Mapa da Saúde demonstrativo' }, { value: 'guided', label: 'Continuar com orientação da equipe' },
  ] },
];

function includes(value: AnswerValue | undefined, option: string) { return Array.isArray(value) && value.includes(option); }
export const hasOption = includes;
