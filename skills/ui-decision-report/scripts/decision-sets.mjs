// The statuses a round decides with. `meta.decisionSet` in findings.json picks one; standard is the default.
// Each set names its statuses by role, so the scripts and the report share one rule:
// - answer: the status an answered question gives its linked findings;
// - planned: the statuses that land in the plan and need a final fix;
// - backlog: planned, but not now;
// - dropped: recorded so the next round does not raise it again;
// - discuss: needs a conversation first.
export const DECISION_SETS = {
  standard: { statuses: ['fix', 'later', 'accept', 'discuss'], answer: 'fix', planned: ['fix', 'later'], backlog: ['later'], dropped: ['accept'], discuss: 'discuss' },
  triage: { statuses: ['self', 'owner', 'cooldown', 'ignore', 'discuss'], answer: 'owner', planned: ['self', 'owner', 'cooldown'], backlog: ['cooldown'], dropped: ['ignore'], discuss: 'discuss' },
};

export function decisionSet(meta) {
  const name = meta?.decisionSet ?? 'standard';
  const set = DECISION_SETS[name];
  if (!set) throw new Error(`meta.decisionSet must be one of ${Object.keys(DECISION_SETS)}, not "${name}"`);
  return { name, ...set };
}
