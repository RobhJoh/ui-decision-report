import { decisionSet } from './decision-sets.mjs';

// The status a finding ends up with, from the decisions read back from the Artifact.
// A finding linked to a question that has an answer gets the set's answer status (fix in the standard
// set) when it is undecided or marked discuss: the user's answer settles it, so the chosen option becomes its fix. The report writes the
// same thing when the user answers; this is the guard for decisions saved before that.
export function statusOf(f, got, questions = [], set = decisionSet()) {
  const d = got.decisions?.[f.id] ?? {};
  const q = f.question && questions.find(x => x.id === f.question);
  const option = q && got.answers?.[q.id]?.option;
  if (option && (!d.status || d.status === set.discuss)) return { status: set.answer, note: d.note ?? '', via: `${q.id} ${option}` };
  return { status: d.status ?? null, note: d.note ?? '', via: d.via ?? null };
}

// Findings whose final fix must be written before the plan: a planned decision (fix or later) with an answered
// question or a note from the user, either of which can change what the original fix says.
export const needsFinalFix = (f, questions = [], set = decisionSet()) => set.planned.includes(f.decision?.status) && !f.finalFix
  && (Boolean(f.decision.note?.trim()) || Boolean(f.decision.via) || Boolean(f.question && questions.find(q => q.id === f.question)?.answer));
