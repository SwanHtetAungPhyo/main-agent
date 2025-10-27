import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import ScheduleForm from './ScheduleForm.js'
import ScheduleList from './ScheduleList.js'

interface WorkflowAreaProps {}



const WorkflowArea = ({}: WorkflowAreaProps) => {
    const [showScheduleForm, setShowScheduleForm] = useState(false)

    // Dark theme only
    const textClass = 'text-zinc-100'
    const textSecondary = 'text-zinc-400'
    const borderClass = 'border-zinc-800'



    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className={`px-4 py-4 ${borderClass} border-b`}>
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className={`text-lg font-semibold ${textClass}`}>Workflow Schedules</h2>
                        <p className={`text-sm ${textSecondary}`}>Manage automated workflow execution schedules</p>
                    </div>
                    <button
                        onClick={() => setShowScheduleForm(true)}
                        className="px-4 py-2 bg-gradient-to-r from-gray-700 to-gray-900 text-white rounded-lg hover:opacity-90 transition-all font-medium flex items-center space-x-2"
                    >
                        <Plus className="h-4 w-4" />
                        <span>New Schedule</span>
                    </button>
                </div>
            </div>

            {/* Schedule Content */}
            <div className="flex-1 overflow-y-auto p-4">
                <ScheduleList />
            </div>

            {/* Schedule Form Modal */}
            <AnimatePresence>
                {showScheduleForm && (
                    <ScheduleForm
                        onClose={() => setShowScheduleForm(false)}
                    />
                )}
            </AnimatePresence>
        </div>
    )
}

export default WorkflowArea