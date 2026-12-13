import type { GradientDef } from './types'

export const GRADIENTS: GradientDef[] = [
  { id: 'dusk', label: 'Dusk', stops: ['#232040', '#6a55b8', '#dd7d9b'] },
  { id: 'harbor', label: 'Harbor', stops: ['#0f172a', '#1d4ed8', '#7dd3fc'] },
  { id: 'meadow', label: 'Meadow', stops: ['#052e16', '#16a34a', '#d9f99d'] },
  { id: 'ember', label: 'Ember Glow', stops: ['#3b0764', '#be123c', '#fdba74'] },
  { id: 'sand', label: 'Sand', stops: ['#f5e9da', '#e8cfa9', '#d4a373'] },
  { id: 'fog', label: 'Fog', stops: ['#e2e8f0', '#cbd5e1', '#94a3b8'] },
  { id: 'orchid', label: 'Orchid', stops: ['#4c1d95', '#a855f7', '#f0abfc'] },
  { id: 'ink', label: 'Ink', stops: ['#09090b', '#27272a', '#52525b'] },
  { id: 'lagoon', label: 'Lagoon', stops: ['#042f2e', '#0d9488', '#99f6e4'] },
  { id: 'rose', label: 'Rose', stops: ['#881337', '#f43f5e', '#fecdd3'] },
  { id: 'sage', label: 'Sage', stops: ['#1a2e22', '#3f6212', '#bef264'] },
  { id: 'slate-blue', label: 'Slate Blue', stops: ['#0f172a', '#334155', '#94a3b8'] },
]

export function getGradient(id: string): GradientDef | undefined {
  return GRADIENTS.find((g) => g.id === id)
}
