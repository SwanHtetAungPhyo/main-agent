/**
 * Schedule range for calendar-based scheduling
 */
export interface ScheduleRange {
  start: number
  end?: number
  step?: number
}

/**
 * Calendar-based schedule specification
 */
export interface ScheduleCalendarSpec {
  second?: ScheduleRange[]
  minute?: ScheduleRange[]
  hour?: ScheduleRange[]
  dayOfMonth?: ScheduleRange[]
  month?: ScheduleRange[]
  dayOfWeek?: ScheduleRange[]
  comment?: string
}

/**
 * Workflow schedule request
 */
export interface WorkflowScheduleRequest {
  scheduleId: string
  workflowType: string
  calendar: ScheduleCalendarSpec
  timezone?: string
  args?: any[]
}

/**
 * API Response types
 */
export interface ScheduleResponse {
  success: boolean
  scheduleId: string
  message?: string
}

export interface Schedule {
  scheduleId: string
  workflowType: string
  calendar: ScheduleCalendarSpec
  timezone: string
  status: 'active' | 'paused' | 'deleted'
  createdAt: string
  nextRunTime?: string
}