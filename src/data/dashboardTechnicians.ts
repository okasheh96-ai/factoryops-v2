export type FloorTechState = 'idle' | 'in_progress' | 'warning' | 'paused'

export const technicianFloorStatus: { name: string; state: FloorTechState }[] = [
  { name: 'Khaled', state: 'idle' },
  { name: 'Ahmed', state: 'in_progress' },
  { name: 'Marco', state: 'paused' },
  { name: 'Priya', state: 'warning' },
]
