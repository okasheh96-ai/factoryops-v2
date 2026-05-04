/** Horizontal workflow — counts roll up to active work (demo). */
export const workflowPipelineStages = [
  { key: 'inspection', label: 'Inspection', count: 2 },
  { key: 'parts', label: 'Parts Check', count: 4 },
  { key: 'in_progress', label: 'In Progress', count: 3 },
  { key: 'qc', label: 'Quality Control', count: 2 },
  { key: 'completed', label: 'Completed', count: 1 },
] as const
