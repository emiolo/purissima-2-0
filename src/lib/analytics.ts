export type JourneyEventName =
  | 'journey_started' | 'authentication_started' | 'authentication_completed' | 'authentication_failed'
  | 'assessment_started' | 'assessment_resumed' | 'assessment_completed'
  | 'assessment_section_viewed' | 'assessment_section_completed' | 'assessment_question_viewed' | 'assessment_question_answered' | 'assessment_step_back' | 'assessment_validation_error' | 'assessment_help_requested' | 'assessment_paused' | 'assessment_processing_failed'
  | 'health_map_viewed' | 'health_map_details_expanded' | 'health_map_continue_clicked' | 'recommendation_viewed' | 'recommendation_continue_clicked'
  | 'plan_selected' | 'help_requested' | 'product_configuration_completed' | 'add_to_cart' | 'view_cart' | 'begin_checkout' | 'payment_failed' | 'purchase' | 'experiment_exposure';
export type JourneyEventParams = Record<string, string | number | boolean | undefined>;
/** Prototype-only: rejects identifiers and health content before dispatching a local CustomEvent. */
const blocked = /name|email|phone|cpf|address|health|diagnos|anamn|card|person|answer|symptom|condition|score/i;
export function track(event: JourneyEventName, params: JourneyEventParams = {}) {
  const safe = Object.fromEntries(Object.entries(params).filter(([key, value]) => value !== undefined && !blocked.test(key)));
  const payload = { event, ...safe, environment: 'prototype', timestamp: new Date().toISOString() };
  window.dispatchEvent(new CustomEvent('purissima:analytics', { detail: payload }));
  if (import.meta.env.DEV) console.info('[Puríssima analytics simulation]', payload);
}
