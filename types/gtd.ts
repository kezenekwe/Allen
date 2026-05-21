export type GTDList =
  | 'inbox'
  | 'next_actions'
  | 'projects'
  | 'waiting_for'
  | 'calendar'
  | 'someday_maybe'
  | 'reference'
  | 'done'
  | 'trash'

export type GTDContext = string // '@work' | '@home' | '@phone' | '@computer' | '@errands'

export type Item = {
  id: string
  user_id: string
  title: string
  notes: string | null
  list: GTDList
  context: GTDContext | null
  project_id: string | null
  waiting_for_person: string | null
  due_date: string | null
  processed_at: string | null
  completed_at: string | null
  created_at: string
  updated_at: string
}

export type Project = {
  id: string
  user_id: string
  title: string
  notes: string | null
  status: 'active' | 'completed' | 'someday'
  next_action_id: string | null
  created_at: string
  updated_at: string
}

export type WeeklyReview = {
  id: string
  user_id: string
  completed_at: string
  notes: string | null
  inbox_count: number | null
  items_processed: number | null
}

export type ProcessDecision =
  | { actionable: false; destination: 'trash' | 'someday_maybe' | 'reference' }
  | { actionable: true; twoMinuteRule: true }
  | { actionable: true; twoMinuteRule: false; outcome: 'delegate'; waitingFor: string }
  | { actionable: true; twoMinuteRule: false; outcome: 'defer_calendar'; dueDate: string }
  | { actionable: true; twoMinuteRule: false; outcome: 'next_action'; context?: string }
  | { actionable: true; twoMinuteRule: false; outcome: 'project' }
