import { useState } from 'react'
import { Plus, MoreHorizontal, Calendar, CheckCircle2, Clock, Filter, Search, Grid, List, Layout, Settings, Bell, ChevronRight, MessageSquare } from 'lucide-react'

const SwiftFlow = () => {
  const [columns] = useState([
    { 
      title: 'Backlog', 
      tasks: [
        { id: 1, title: 'Deep link implementation', priority: 'High', color: 'rose', status: 'Blocked' },
        { id: 2, title: 'SVG Icon System', priority: 'Low', color: 'cyan', status: 'Ready' }
      ] 
    },
    { 
      title: 'In Progress', 
      tasks: [
        { id: 3, title: 'User Onboarding Flow', priority: 'High', color: 'rose', status: 'Active' },
        { id: 4, title: 'Billing Integration', priority: 'Medium', color: 'amber', status: 'Active' },
        { id: 5, title: 'Mobile Responsive Audit', priority: 'Medium', color: 'amber', status: 'Active' }
      ] 
    },
    { 
      title: 'Done', 
      tasks: [
        { id: 6, title: 'Marketing Hero Section', priority: 'Completed', color: 'emerald', status: 'Done' },
        { id: 7, title: 'Password Reset Bug', priority: 'Completed', color: 'emerald', status: 'Done' }
      ] 
    }
  ])

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col font-sans">
      {/* Top Navigation */}
      <header className="h-16 border-b border-slate-200 px-8 flex items-center justify-between bg-white sticky top-0 z-10">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Layout size={18} className="fill-current" />
            </div>
            <span className="font-bold text-lg tracking-tight">SwiftFlow</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-1">
            {['Inbox', 'My Tasks', 'Projects', 'Teams'].map(item => (
              <button key={item} className="px-3 py-1.5 rounded-md text-sm font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                {item}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden lg:block">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Quick search (⌘K)" 
              className="w-64 bg-slate-100/50 border-none rounded-lg py-1.5 pl-9 pr-4 text-xs focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
          </div>
          <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-rose-500 rounded-full border-2 border-white"></span>
          </button>
          <div className="w-8 h-8 rounded-full bg-indigo-100 border border-indigo-200 text-indigo-700 font-bold flex items-center justify-center text-xs">
            KD
          </div>
        </div>
      </header>

      {/* Sub Header */}
      <div className="px-8 py-6 bg-white border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold tracking-tight">Web App Redesign</h1>
            <span className="px-2 py-0.5 bg-slate-100 text-[10px] font-bold text-slate-500 rounded uppercase">Public</span>
          </div>
          <p className="text-slate-500 text-sm">Design and development for the 2024 launch.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2 mr-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className={`w-8 h-8 rounded-full border-2 border-white bg-slate-${200 + i*100} ring-1 ring-slate-200`}></div>
            ))}
            <button className="w-8 h-8 rounded-full border-2 border-white bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-slate-100 transition-colors">
              <Plus size={14} />
            </button>
          </div>
          <button className="btn-primary-indigo bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 shadow-sm">
            <Plus size={18} /> New Task
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <main className="flex-grow p-8 overflow-x-auto bg-[#f8fafc]/50">
        <div className="flex gap-6 h-full min-w-max">
          {columns.map((col) => (
            <div key={col.title} className="w-80 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900 text-sm">{col.title}</h3>
                  <span className="px-1.5 py-0.5 bg-slate-200/50 text-slate-500 text-[10px] font-bold rounded">
                    {col.tasks.length}
                  </span>
                </div>
                <button className="text-slate-400 hover:text-slate-600">
                  <MoreHorizontal size={18} />
                </button>
              </div>

              <div className="space-y-4">
                {col.tasks.map((task) => (
                  <div key={task.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all group cursor-grab active:cursor-grabbing">
                    <div className="flex justify-between items-start mb-3">
                      <span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-md ${
                        task.priority === 'High' ? 'bg-rose-50 text-rose-600' : 
                        task.priority === 'Medium' ? 'bg-amber-50 text-amber-600' :
                        'bg-emerald-50 text-emerald-600'
                      }`}>
                        {task.priority}
                      </span>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400">
                        <MoreHorizontal size={14} />
                      </button>
                    </div>
                    
                    <h4 className="font-bold text-[14px] text-slate-800 mb-4">{task.title}</h4>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                      <div className="flex items-center gap-3 text-slate-400">
                         <div className="flex items-center gap-1">
                            <MessageSquare size={13} />
                            <span className="text-[10px] font-medium">3</span>
                         </div>
                         <div className="flex items-center gap-1">
                            <CheckCircle2 size={13} />
                            <span className="text-[10px] font-medium">1/4</span>
                         </div>
                      </div>
                      <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200"></div>
                    </div>
                  </div>
                ))}
                
                <button className="w-full py-3 rounded-xl border-2 border-dashed border-slate-200 text-slate-400 text-sm font-medium hover:border-indigo-200 hover:text-indigo-500 transition-all flex items-center justify-center gap-2">
                  <Plus size={16} /> Add card
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default SwiftFlow
