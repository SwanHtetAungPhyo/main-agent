import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Calendar, 
  Clock, 
  Play, 
  Pause, 
  Trash2, 
  AlertCircle,
  CheckCircle,
  MoreVertical
} from 'lucide-react'
import { 
  useSchedules, 
  useDeleteSchedule, 
  usePauseSchedule, 
  useResumeSchedule 
} from '../../hooks/useScheduleQuery.js'
import type { Schedule } from '../../types/schedule'

interface ScheduleListProps {}

const ScheduleList = ({}: ScheduleListProps) => {
  const { data: schedules, isLoading, error } = useSchedules()
  const deleteSchedule = useDeleteSchedule()
  const pauseSchedule = usePauseSchedule()
  const resumeSchedule = useResumeSchedule()
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  // Dark theme only
  const cardBg = 'bg-zinc-900'
  const textClass = 'text-zinc-100'
  const textSecondary = 'text-zinc-400'
  const borderClass = 'border-zinc-800'
  const hoverBg = 'hover:bg-zinc-800'

  const getStatusIcon = (status: Schedule['status']) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'paused':
        return <Pause className="h-4 w-4 text-yellow-500" />
      case 'deleted':
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: Schedule['status']) => {
    switch (status) {
      case 'active':
        return 'text-green-500 bg-green-100 dark:bg-green-900/20'
      case 'paused':
        return 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/20'
      case 'deleted':
        return 'text-red-500 bg-red-100 dark:bg-red-900/20'
      default:
        return 'text-gray-500 bg-gray-100 dark:bg-gray-900/20'
    }
  }

  const formatWorkflowType = (type: string) => {
    return type
      .replace(/-/g, ' ')
      .replace(/workflow/g, '')
      .replace(/\b\w/g, l => l.toUpperCase())
      .trim()
  }

  const formatNextRun = (nextRunTime?: string) => {
    if (!nextRunTime) return 'Not scheduled'
    
    const date = new Date(nextRunTime)
    const now = new Date()
    const diff = date.getTime() - now.getTime()
    
    if (diff < 0) return 'Overdue'
    
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(hours / 24)
    
    if (days > 0) {
      return `in ${days}d ${hours % 24}h`
    } else if (hours > 0) {
      return `in ${hours}h`
    } else {
      const minutes = Math.floor(diff / (1000 * 60))
      return `in ${minutes}m`
    }
  }

  const handleAction = async (action: string, scheduleId: string) => {
    setActiveDropdown(null)
    
    try {
      switch (action) {
        case 'pause':
          await pauseSchedule.mutateAsync(scheduleId)
          break
        case 'resume':
          await resumeSchedule.mutateAsync(scheduleId)
          break
        case 'delete':
          if (confirm('Are you sure you want to delete this schedule?')) {
            await deleteSchedule.mutateAsync(scheduleId)
          }
          break
      }
    } catch (error) {
      console.error(`Error ${action}ing schedule:`, error)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
          <span className={textSecondary}>Loading schedules...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h3 className={`text-lg font-semibold ${textClass} mb-2`}>Error Loading Schedules</h3>
          <p className={textSecondary}>{error.message}</p>
        </div>
      </div>
    )
  }

  if (!schedules || schedules.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Calendar className={`h-12 w-12 ${textSecondary} mx-auto mb-4`} />
          <h3 className={`text-lg font-semibold ${textClass} mb-2`}>No Schedules Yet</h3>
          <p className={textSecondary}>Create your first workflow schedule to get started</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className={`text-lg font-semibold ${textClass}`}>Active Schedules</h3>
        <span className={`text-sm ${textSecondary}`}>
          {schedules.filter((s: Schedule) => s.status === 'active').length} active, {schedules.length} total
        </span>
      </div>

      <div className="space-y-3">
        {schedules.map((schedule: Schedule) => (
          <motion.div
            key={schedule.scheduleId}
            className={`${cardBg} ${borderClass} border rounded-lg p-4 ${hoverBg} transition-all`}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  {getStatusIcon(schedule.status)}
                  <h4 className={`font-medium ${textClass}`}>
                    {formatWorkflowType(schedule.workflowType)}
                  </h4>
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(schedule.status)}`}>
                    {schedule.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className={`${textSecondary} block`}>Next Run</span>
                    <span className={textClass}>{formatNextRun(schedule.nextRunTime)}</span>
                  </div>
                  <div>
                    <span className={`${textSecondary} block`}>Timezone</span>
                    <span className={textClass}>{schedule.timezone}</span>
                  </div>
                  <div>
                    <span className={`${textSecondary} block`}>Created</span>
                    <span className={textClass}>
                      {new Date(schedule.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {schedule.calendar.comment && (
                  <p className={`text-sm ${textSecondary} mt-2`}>
                    {schedule.calendar.comment}
                  </p>
                )}
              </div>
              
              <div className="relative">
                <button
                  onClick={() => setActiveDropdown(
                    activeDropdown === schedule.scheduleId ? null : schedule.scheduleId
                  )}
                  className={`p-2 rounded-lg ${textSecondary} ${hoverBg} transition-all`}
                >
                  <MoreVertical className="h-4 w-4" />
                </button>

                <AnimatePresence>
                  {activeDropdown === schedule.scheduleId && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -10 }}
                      className={`absolute right-0 mt-2 w-48 ${cardBg} ${borderClass} border rounded-lg shadow-lg z-10`}
                    >
                      <div className="py-1">
                        {schedule.status === 'active' ? (
                          <button
                            onClick={() => handleAction('pause', schedule.scheduleId)}
                            disabled={pauseSchedule.isPending}
                            className={`w-full flex items-center space-x-2 px-4 py-2 text-sm ${textClass} ${hoverBg} transition-all`}
                          >
                            <Pause className="h-4 w-4" />
                            <span>Pause</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => handleAction('resume', schedule.scheduleId)}
                            disabled={resumeSchedule.isPending}
                            className={`w-full flex items-center space-x-2 px-4 py-2 text-sm ${textClass} ${hoverBg} transition-all`}
                          >
                            <Play className="h-4 w-4" />
                            <span>Resume</span>
                          </button>
                        )}
                        
                        <button
                          onClick={() => handleAction('delete', schedule.scheduleId)}
                          disabled={deleteSchedule.isPending}
                          className={`w-full flex items-center space-x-2 px-4 py-2 text-sm text-red-600 ${hoverBg} transition-all`}
                        >
                          <Trash2 className="h-4 w-4" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default ScheduleList