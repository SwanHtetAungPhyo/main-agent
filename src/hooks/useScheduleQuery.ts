import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@clerk/clerk-react'
import { scheduleApi } from '../services/schedule-api'
import type { WorkflowScheduleRequest } from '../types/schedule'

/**
 * Query key factory
 */
export const scheduleKeys = {
  all: ['schedules'] as const,
  lists: () => [...scheduleKeys.all, 'list'] as const,
  list: (filters?: any) => [...scheduleKeys.lists(), { filters }] as const,
  details: () => [...scheduleKeys.all, 'detail'] as const,
  detail: (id: string) => [...scheduleKeys.details(), id] as const,
}

/**
 * Hook to get all schedules
 */
export function useSchedules() {
  const { getToken } = useAuth()

  return useQuery({
    queryKey: scheduleKeys.lists(),
    queryFn: async () => {
      const token = await getToken()
      if (!token) throw new Error('Not authenticated')
      return scheduleApi.getSchedules(token)
    },
    staleTime: 30000, // 30 seconds
  })
}

/**
 * Hook to get a specific schedule
 */
export function useSchedule(scheduleId: string) {
  const { getToken } = useAuth()

  return useQuery({
    queryKey: scheduleKeys.detail(scheduleId),
    queryFn: async () => {
      const token = await getToken()
      if (!token) throw new Error('Not authenticated')
      return scheduleApi.getSchedule(token, scheduleId)
    },
    enabled: !!scheduleId,
  })
}

/**
 * Hook to create a schedule
 */
export function useCreateSchedule() {
  const { getToken } = useAuth()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (request: WorkflowScheduleRequest) => {
      const token = await getToken()
      if (!token) throw new Error('Not authenticated')
      return scheduleApi.createSchedule(token, request)
    },
    onSuccess: () => {
      // Invalidate and refetch schedules
      queryClient.invalidateQueries({ queryKey: scheduleKeys.lists() })
    },
  })
}

/**
 * Hook to update a schedule
 */
export function useUpdateSchedule() {
  const { getToken } = useAuth()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      scheduleId,
      request,
    }: {
      scheduleId: string
      request: Partial<WorkflowScheduleRequest>
    }) => {
      const token = await getToken()
      if (!token) throw new Error('Not authenticated')
      return scheduleApi.updateSchedule(token, scheduleId, request)
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.lists() })
      queryClient.invalidateQueries({ queryKey: scheduleKeys.detail(variables.scheduleId) })
    },
  })
}

/**
 * Hook to delete a schedule
 */
export function useDeleteSchedule() {
  const { getToken } = useAuth()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (scheduleId: string) => {
      const token = await getToken()
      if (!token) throw new Error('Not authenticated')
      return scheduleApi.deleteSchedule(token, scheduleId)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.lists() })
    },
  })
}

/**
 * Hook to pause a schedule
 */
export function usePauseSchedule() {
  const { getToken } = useAuth()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (scheduleId: string) => {
      const token = await getToken()
      if (!token) throw new Error('Not authenticated')
      return scheduleApi.pauseSchedule(token, scheduleId)
    },
    onSuccess: (_, scheduleId) => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.lists() })
      queryClient.invalidateQueries({ queryKey: scheduleKeys.detail(scheduleId) })
    },
  })
}

/**
 * Hook to resume a schedule
 */
export function useResumeSchedule() {
  const { getToken } = useAuth()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (scheduleId: string) => {
      const token = await getToken()
      if (!token) throw new Error('Not authenticated')
      return scheduleApi.resumeSchedule(token, scheduleId)
    },
    onSuccess: (_, scheduleId) => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.lists() })
      queryClient.invalidateQueries({ queryKey: scheduleKeys.detail(scheduleId) })
    },
  })
}