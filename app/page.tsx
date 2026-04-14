'use client'

import { useEffect, useState } from 'react'

const checklistData = [
  {
    phase: "Phase 1: Design & in-Figma copy review",
    section: "Pre-launch",
    id: "p1",
    tasks: [
      { id: "t1-1", role: "Squad designer", roleColor: "blue", action: "Design screens & draft EN copy in Figma", desc: "Set up the initial frames and propose text." },
      { id: "t1-2", role: "CX writer", roleColor: "teal", action: "Review draft copy in Figma", desc: "Understand screen context, layout constraints & flow." },
      { id: "t1-3", role: "CX writer", roleColor: "teal", action: "Comments & Revisions", desc: "Add Figma comments if revisions are needed." },
      { id: "t1-4", role: "Squad designer", roleColor: "blue", action: "Update copy on frames", desc: "Apply revisions requested by CX writer." },
      { id: "t1-5", role: "CX writer", roleColor: "teal", action: "Approve copy in Figma", desc: "Give final in-Figma sign-off." }
    ]
  },
  {
    phase: "Phase 2: Export to Lokalise & CX edit",
    section: "Pre-launch",
    id: "p2",
    tasks: [
      { id: "t2-1", role: "Squad designer", roleColor: "blue", action: "Export strings via plugin", desc: "Frame screenshots auto-attached as context." },
      { id: "t2-2", role: "Lokalise plugin", roleColor: "figma", action: "Create strings in Lokalise", desc: "Ensure keys named after frames & screenshots attached." },
      { id: "t2-3", role: "CX writer", roleColor: "teal", action: "Formal edit in Lokalise", desc: "Finalises wording, tone notes & char-limit flags." }
    ]
  },
  {
    phase: "Phase 3: Import back & PO visual approval",
    section: "Pre-launch",
    id: "p3",
    tasks: [
      { id: "t3-1", role: "Lokalise plugin", roleColor: "figma", action: "Import approved EN copy to Figma", desc: "Edited strings populate design frames." },
      { id: "t3-2", role: "Squad PO / PM", roleColor: "blue", action: "Visual approval in Figma", desc: "Check fit, no truncation, flow intact across all screens." },
      { id: "t3-3", role: "Squad PO / PM", roleColor: "blue", action: "Approve in Lokalise", desc: "Mark strings 'ready for translation'." }
    ]
  },
  {
    phase: "Phase 4: Translation",
    section: "Pre-launch",
    id: "p4",
    tasks: [
      { id: "t4-1", role: "Lokalise plugin", roleColor: "gray", action: "Assign tasks by language", desc: "Approved EN strings dispatched to translators via Lokalise platform." },
      { id: "t4-2", role: "Translator", roleColor: "purple", action: "Translate from EN source", desc: "Work from approved copy; use frame screenshots for context." },
      { id: "t4-3", role: "CX writer", roleColor: "teal", action: "Linguistic QA & tone check", desc: "Quality gate across all locales. Reject if revisions needed." },
      { id: "t4-4", role: "CX writer", roleColor: "teal", action: "Verify all locales", desc: "Mark strings as verified; notify developer." }
    ]
  },
  {
    phase: "Phase 5: Dev release & QA",
    section: "Pre-launch",
    id: "p5",
    tasks: [
      { id: "t5-1", role: "Squad developer", roleColor: "blue", action: "Pull verified strings from Lokalise", desc: "Integrate via CLI/API. Key names match Figma frames." },
      { id: "t5-2", role: "Squad QA engineer", roleColor: "blue", action: "Verify strings in staging", desc: "Cross-check live screens against approved Figma frames." },
      { id: "t5-3", role: "CX writer", roleColor: "teal", action: "Final sign-off & staging check", desc: "Compare live screens to approved Figma. Raise hotfix if needed." },
      { id: "t5-4", role: "Squad developer", roleColor: "blue", action: "Deploy to production", desc: "Feature goes live." }
    ]
  },
  {
    phase: "Phase 6: Change intake & triage",
    section: "Post-launch",
    id: "p6",
    tasks: [
      { id: "t6-1", role: "Trigger", roleColor: "amber", action: "Change request raised", desc: "New screen, copy tweak, or A/B variant." },
      { id: "t6-2", role: "Squad PO / PM", roleColor: "blue", action: "Scope change in backlog", desc: "Classify: new screen / copy edit / deprecation." },
      { id: "t6-3", role: "CX writer", roleColor: "teal", action: "Assess string impact", desc: "Own triage path decision." }
    ]
  },
  {
    phase: "Phase 7: Design update & in-Figma review",
    section: "Post-launch",
    id: "p7",
    tasks: [
      { id: "t7-1", role: "Squad designer", roleColor: "blue", action: "Update screens in Figma", desc: "Revised frames with updated draft copy." },
      { id: "t7-2", role: "CX writer", roleColor: "teal", action: "Review changes in Figma", desc: "Confirm context before re-export. Revisions if needed." },
      { id: "t7-3", role: "Lokalise plugin", roleColor: "figma", action: "Re-export delta strings only", desc: "Existing unchanged keys unaffected." }
    ]
  },
  {
    phase: "Phase 8: Retranslation & PO re-check",
    section: "Post-launch",
    id: "p8",
    tasks: [
      { id: "t8-1", role: "CX writer", roleColor: "teal", action: "Edit changed strings in Lokalise", desc: "Re-approve source. Flags locale strings as unverified." },
      { id: "t8-2", role: "Lokalise plugin", roleColor: "figma", action: "Import updated copy to Figma", desc: "Revised strings populate updated frames." },
      { id: "t8-3", role: "Squad PO / PM", roleColor: "blue", action: "Visual re-check in Figma", desc: "Confirm fit. If approved, retranslation triggered." }
    ]
  },
  {
    phase: "Phase 9: Targeted release",
    section: "Post-launch",
    id: "p9",
    tasks: [
      { id: "t9-1", role: "Translator", roleColor: "purple", action: "Retranslate affected strings", desc: "Work from updated EN source; no auto-fill." },
      { id: "t9-2", role: "CX writer", roleColor: "teal", action: "Re-approve changed strings", desc: "Only modified keys require sign-off." },
      { id: "t9-3", role: "Squad developer", roleColor: "blue", action: "Pull & deploy updated strings", desc: "OTA push for copy-only changes. Confirm deploy live." }
    ]
  },
  {
    phase: "Phase 10: Asset ownership & reporting",
    section: "Ongoing governance",
    id: "p10",
    tasks: [
      { id: "t10-1", role: "CX writer", roleColor: "teal", action: "Maintain TM, glossary & style guide", desc: "No squad can edit linguistic assets directly (CX writer lead)." },
      { id: "t10-2", role: "Translator", roleColor: "purple", action: "Maintain language-specific TM", desc: "Flag glossary conflicts to CX lead (Translator lead)." },
      { id: "t10-3", role: "Lokalise plugin", roleColor: "gray", action: "Completion stats & change history", desc: "Full audit trail per key, per locale in Lokalise platform." }
    ]
  }
];

export default function Home() {
  const [state, setState] = useState<Record<string, boolean>>({})
  const [currentFilter, setCurrentFilter] = useState('all')
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(new Set())
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedState = localStorage.getItem('lokaliseChecklistState')
    if (savedState) {
      setState(JSON.parse(savedState))
    }
  }, [])

  const handleCheckboxChange = (id: string, checked: boolean) => {
    const newState = { ...state, [id]: checked }
    setState(newState)
    localStorage.setItem('lokaliseChecklistState', JSON.stringify(newState))
  }

  const togglePhase = (phaseId: string) => {
    const newExpanded = new Set(expandedPhases)
    if (newExpanded.has(phaseId)) {
      newExpanded.delete(phaseId)
    } else {
      newExpanded.add(phaseId)
    }
    setExpandedPhases(newExpanded)
  }

  const resetChecklist = () => {
    setState({})
    localStorage.removeItem('lokaliseChecklistState')
  }

  if (!mounted) return null

  const filteredPhases = checklistData.map(phase => ({
    ...phase,
    tasks: currentFilter === 'all' 
      ? phase.tasks 
      : phase.tasks.filter(task => task.role === currentFilter)
  }))

  const totalTasks = filteredPhases.reduce((sum, phase) => sum + phase.tasks.length, 0)
  const completedTasks = filteredPhases.reduce((sum, phase) => 
    sum + phase.tasks.filter(task => state[task.id]).length, 0)
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  const getRoleColor = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'bg-blue-50 text-blue-700 border-blue-200',
      teal: 'bg-teal-50 text-teal-700 border-teal-200',
      purple: 'bg-purple-50 text-purple-700 border-purple-200',
      figma: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      gray: 'bg-gray-100 text-gray-700 border-gray-300',
      amber: 'bg-amber-50 text-amber-700 border-amber-200',
    }
    return colors[color] || colors.gray
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-2xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">Lokalise Lifecycle Checklist</h1>
            <p className="mt-2 text-gray-600">Interactive tracker for localization workflows</p>
          </div>
          
          <div className="flex items-center gap-4 rounded-lg border border-gray-200 bg-white px-5 py-3 shadow-sm">
            <svg viewBox="0 0 36 36" className="h-12 w-12">
              <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#f2f4f7" strokeWidth="3.8" />
              <circle 
                cx="18" 
                cy="18" 
                r="15.9155" 
                fill="none" 
                stroke="#7f56d9" 
                strokeWidth="3.8"
                strokeDasharray={`${progressPercent}, 100`}
                strokeLinecap="round"
              />
            </svg>
            <div className="text-right">
              <div className="text-2xl font-semibold text-gray-900">{progressPercent}%</div>
              <div className="text-sm font-medium text-gray-500">Completed</div>
            </div>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {['All Roles', 'Squad designer', 'CX writer', 'Squad PO / PM', 'Translator', 'Squad developer', 'Squad QA engineer', 'Lokalise plugin'].map(role => (
            <button
              key={role}
              onClick={() => setCurrentFilter(role === 'All Roles' ? 'all' : role)}
              className={`rounded-lg border px-3 py-2 text-sm font-semibold transition-all ${
                (role === 'All Roles' && currentFilter === 'all') || (role !== 'All Roles' && currentFilter === role)
                  ? 'border-gray-300 bg-gray-50 text-gray-800'
                  : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {role}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredPhases.map(phase => (
            <div key={phase.id} className={`overflow-hidden rounded-lg border transition-all ${phase.tasks.length === 0 ? 'hidden' : 'border-gray-200 bg-white shadow-sm'}`}>
              <button
                onClick={() => togglePhase(phase.id)}
                className="flex w-full items-center justify-between bg-white px-5 py-4 hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold text-gray-900">{phase.phase}</h3>
                  <span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">
                    {phase.tasks.filter(t => state[t.id]).length}/{phase.tasks.length}
                  </span>
                </div>
                <svg
                  className={`h-5 w-5 text-gray-400 transition-transform ${expandedPhases.has(phase.id) ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>

              {expandedPhases.has(phase.id) && (
                <div className="border-t border-gray-200">
                  <ul className="divide-y divide-gray-200">
                    {phase.tasks.map(task => (
                      <li
                        key={task.id}
                        data-id={task.id}
                        className={`flex items-start gap-4 px-5 py-4 transition-colors ${state[task.id] ? 'bg-gray-50' : 'hover:bg-gray-50'}`}
                      >
                        <label className="relative mt-0.5 flex cursor-pointer items-center">
                          <input
                            type="checkbox"
                            checked={state[task.id] || false}
                            onChange={(e) => handleCheckboxChange(task.id, e.target.checked)}
                            className="h-5 w-5 cursor-pointer rounded border-gray-300 text-purple-600 shadow-sm"
                          />
                        </label>
                        <div className="flex-1">
                          <div className={`text-sm font-medium ${state[task.id] ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                            {task.action}
                          </div>
                          <p className={`mt-1 text-sm ${state[task.id] ? 'text-gray-400' : 'text-gray-500'}`}>
                            {task.desc}
                          </p>
                          <div className="mt-3 flex items-center gap-2">
                            <span className={`inline-block border px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(task.roleColor)}`}>
                              {task.role}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <button
            onClick={resetChecklist}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
          >
            Reset Progress
          </button>
        </div>
      </div>
    </main>
  )
}
