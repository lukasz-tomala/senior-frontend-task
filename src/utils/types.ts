export type ChunkType =
  | 'process_stage'
  | 'machine_element'
  | 'machine_part'
  | 'procedure'
  | 'concept'

export const TYPE_LABELS: Record<ChunkType, string> = {
  process_stage:   'types.process_stage',
  machine_element: 'types.machine_element',
  machine_part:    'types.machine_part',
  procedure:       'types.procedure',
  concept:         'types.concept',
}

export const TYPE_COLORS: Record<ChunkType, string> = {
  process_stage:   '#4f8ef7',
  machine_element: '#27ae60',
  machine_part:    '#16a085',
  procedure:       '#e67e22',
  concept:         '#8e44ad',
}

export const DEFAULT_COLOR = '#95a5a6'
