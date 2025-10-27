import type { WorkflowScheduleRequest, ScheduleResponse, Schedule } from '../types/schedule'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

/**
 * Make authenticated API request
 */
async function fetchWithAuth(
  endpoint: string,
  token: string,
  options: RequestInit = {}
): Promise<Response> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }))
    throw new Error(error.message || `HTTP ${response.status}`)
  }

  return response
}

/**
 * Schedule API Service
 */
export const scheduleApi = {
  /**
   * Create a new workflow schedule
   */
  createSchedule: async (
    token: string,
    request: WorkflowScheduleRequest
  ): Promise<ScheduleResponse> => {
    const response = await fetchWithAuth('/api/workflow/schedule', token, {
      method: 'POST',
      body: JSON.stringify(request),
    })
    return response.json()
  },

  /**
   * Get all schedules for current user
   */
  getSchedules: async (token: string): Promise<Schedule[]> => {
    const response = await fetchWithAuth('/api/workflow/schedule', token, {
      method: 'GET',
    })
    return response.json()
  },

  /**
   * Get a specific schedule
   */
  getSchedule: async (token: string, scheduleId: string): Promise<Schedule> => {
    const response = await fetchWithAuth(`/api/workflow/schedule/${scheduleId}`, token, {
      method: 'GET',
    })
    return response.json()
  },

  /**
   * Update a schedule
   */
  updateSchedule: async (
    token: string,
    scheduleId: string,
    request: Partial<WorkflowScheduleRequest>
  ): Promise<ScheduleResponse> => {
    const response = await fetchWithAuth(`/api/workflow/schedule/${scheduleId}`, token, {
      method: 'PATCH',
      body: JSON.stringify(request),
    })
    return response.json()
  },

  /**
   * Delete a schedule
   */
  deleteSchedule: async (token: string, scheduleId: string): Promise<ScheduleResponse> => {
    const response = await fetchWithAuth(`/api/workflow/schedule/${scheduleId}`, token, {
      method: 'DELETE',
    })
    return response.json()
  },

  /**
   * Pause a schedule
   */
  pauseSchedule: async (token: string, scheduleId: string): Promise<ScheduleResponse> => {
    const response = await fetchWithAuth(`/api/workflow/schedule/${scheduleId}/pause`, token, {
      method: 'POST',
    })
    return response.json()
  },

  /**
   * Resume a schedule
   */
  resumeSchedule: async (token: string, scheduleId: string): Promise<ScheduleResponse> => {
    const response = await fetchWithAuth(`/api/workflow/schedule/${scheduleId}/resume`, token, {
      method: 'POST',
    })
    return response.json()
  },
}