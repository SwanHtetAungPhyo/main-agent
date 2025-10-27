import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Save, X } from 'lucide-react'
import { useCreateSchedule } from '../../hooks/useScheduleQuery.js'
import type { WorkflowScheduleRequest, ScheduleCalendarSpec } from '../../types/schedule'

interface ScheduleFormProps {
  onClose: () => void
}

const ScheduleForm = ({ onClose }: ScheduleFormProps) => {
  const createSchedule = useCreateSchedule()
  const [workflowType, setWorkflowType] = useState('stock-analysis-workflow')
  const [scheduleType, setScheduleType] = useState('market-hours')
  const [customHour, setCustomHour] = useState(9)
  const [customMinute, setCustomMinute] = useState(30)
  const [timezone, setTimezone] = useState('America/New_York')

  // Dark theme only
  const cardBg = 'bg-zinc-900'
  const textClass = 'text-zinc-100'
  const textSecondary = 'text-zinc-400'
  const borderClass = 'border-zinc-800'
  const inputBg = 'bg-zinc-800'
  const hoverBg = 'hover:bg-zinc-800'

  const workflowOptions = [
    { value: 'stock-analysis-workflow', label: 'Stock Analysis', description: 'Daily market analysis and trend identification' },
    { value: 'data-sync-workflow', label: 'Data Sync', description: 'Sync data across systems and maintain consistency' },
    { value: 'market-research-workflow', label: 'Market Research', description: 'Weekly market research and analysis' },
    { value: 'risk-assessment-workflow', label: 'Risk Assessment', description: 'Monthly risk evaluation and mitigation' },
  ]

  const scheduleOptions = [
    { value: 'market-hours', label: 'Market Hours', description: 'Weekdays at 9:30 AM EST (Market Open)' },
    { value: 'daily', label: 'Daily', description: 'Every day at specified time' },
    { value: 'weekly', label: 'Weekly', description: 'Every Monday at specified time' },
    { value: 'monthly', label: 'Monthly', description: '1st of each month at specified time' },
    { value: 'custom', label: 'Custom', description: 'Custom schedule configuration' },
  ]

  const getScheduleCalendar = (): ScheduleCalendarSpec => {
    switch (scheduleType) {
      case 'market-hours':
        return {
          minute: [{ start: 30 }],
          hour: [{ start: 9 }],
          dayOfWeek: [{ start: 1, end: 5 }], // Monday-Friday
          comment: 'Market open analysis',
        }
      case 'daily':
        return {
          minute: [{ start: customMinute }],
          hour: [{ start: customHour }],
          comment: 'Daily execution',
        }
      case 'weekly':
        return {
          minute: [{ start: customMinute }],
          hour: [{ start: customHour }],
          dayOfWeek: [{ start: 1 }], // Monday
          comment: 'Weekly execution',
        }
      case 'monthly':
        return {
          minute: [{ start: customMinute }],
          hour: [{ start: customHour }],
          dayOfMonth: [{ start: 1 }], // 1st of month
          comment: 'Monthly execution',
        }
      default:
        return {
          minute: [{ start: customMinute }],
          hour: [{ start: customHour }],
          comment: 'Custom schedule',
        }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const calendar = getScheduleCalendar()
    const request: WorkflowScheduleRequest = {
      scheduleId: `schedule-${Date.now()}`,
      workflowType,
      calendar,
      timezone,
      args: [{ userId: 'current-user-id' }],
    }

    try {
      await createSchedule.mutateAsync(request)
      onClose()
    } catch (error) {
      console.error('Error creating schedule:', error)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
    >
      <div className={`${cardBg} ${borderClass} border rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-6 ${borderClass} border-b`}>
          <div className="flex items-center space-x-2">
            <Calendar className={`h-5 w-5 ${textClass}`} />
            <h2 className={`text-lg font-semibold ${textClass}`}>Schedule Workflow</h2>
          </div>
          <button
            onClick={onClose}
            className={`p-1 rounded ${textSecondary} ${hoverBg} transition-all`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Workflow Type */}
          <div>
            <label className={`block text-sm font-medium ${textClass} mb-3`}>
              Workflow Type
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {workflowOptions.map((option) => (
                <label
                  key={option.value}
                  className={`flex items-start space-x-3 p-3 rounded-lg border cursor-pointer transition-all ${
                    workflowType === option.value
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : `${borderClass} ${hoverBg}`
                  }`}
                >
                  <input
                    type="radio"
                    name="workflowType"
                    value={option.value}
                    checked={workflowType === option.value}
                    onChange={(e) => setWorkflowType(e.target.value)}
                    className="mt-1"
                  />
                  <div>
                    <div className={`font-medium ${textClass}`}>{option.label}</div>
                    <div className={`text-xs ${textSecondary}`}>{option.description}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Schedule Type */}
          <div>
            <label className={`block text-sm font-medium ${textClass} mb-3`}>
              Schedule Type
            </label>
            <div className="space-y-2">
              {scheduleOptions.map((option) => (
                <label
                  key={option.value}
                  className={`flex items-start space-x-3 p-3 rounded-lg border cursor-pointer transition-all ${
                    scheduleType === option.value
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : `${borderClass} ${hoverBg}`
                  }`}
                >
                  <input
                    type="radio"
                    name="scheduleType"
                    value={option.value}
                    checked={scheduleType === option.value}
                    onChange={(e) => setScheduleType(e.target.value)}
                    className="mt-1"
                  />
                  <div>
                    <div className={`font-medium ${textClass}`}>{option.label}</div>
                    <div className={`text-xs ${textSecondary}`}>{option.description}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Custom Time Settings */}
          {scheduleType !== 'market-hours' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium ${textClass} mb-2`}>
                  Hour (24h format)
                </label>
                <input
                  type="number"
                  min="0"
                  max="23"
                  value={customHour}
                  onChange={(e) => setCustomHour(parseInt(e.target.value))}
                  className={`w-full px-3 py-2 ${inputBg} ${borderClass} border rounded-lg ${textClass} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${textClass} mb-2`}>
                  Minute
                </label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={customMinute}
                  onChange={(e) => setCustomMinute(parseInt(e.target.value))}
                  className={`w-full px-3 py-2 ${inputBg} ${borderClass} border rounded-lg ${textClass} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>
            </div>
          )}

          {/* Timezone */}
          <div>
            <label className={`block text-sm font-medium ${textClass} mb-2`}>
              Timezone
            </label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className={`w-full px-3 py-2 ${inputBg} ${borderClass} border rounded-lg ${textClass} focus:outline-none focus:ring-2 focus:ring-blue-500`}
            >
              <option value="America/New_York">Eastern Time (ET)</option>
              <option value="America/Chicago">Central Time (CT)</option>
              <option value="America/Denver">Mountain Time (MT)</option>
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
              <option value="UTC">UTC</option>
            </select>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className={`px-4 py-2 ${borderClass} border rounded-lg ${textSecondary} ${hoverBg} transition-all`}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createSchedule.isPending}
              className="px-6 py-2 bg-gradient-to-r from-gray-700 to-gray-900 text-white rounded-lg hover:opacity-90 transition-all font-medium flex items-center space-x-2"
            >
              {createSchedule.isPending ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Creating...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Create Schedule</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  )
}

export default ScheduleForm