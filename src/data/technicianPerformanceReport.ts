export interface TechnicianPerformanceRow {
  name: string
  jobsCompleted: number
  avgTimeHours: number
  delays: number
}

export const technicianPerformanceRows: TechnicianPerformanceRow[] = [
  { name: 'Ahmed', jobsCompleted: 28, avgTimeHours: 3.2, delays: 1 },
  { name: 'Khaled', jobsCompleted: 19, avgTimeHours: 4.1, delays: 3 },
  { name: 'Priya', jobsCompleted: 22, avgTimeHours: 2.8, delays: 0 },
  { name: 'Marco', jobsCompleted: 31, avgTimeHours: 3.6, delays: 2 },
]
