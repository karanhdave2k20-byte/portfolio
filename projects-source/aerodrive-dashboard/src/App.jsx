import { useState } from 'react'
import { Activity, Battery, Zap, Wind, Navigation, Shield, Settings, Menu, Bell, User, ChevronUp } from 'lucide-react'

const AeroDrive = () => {
  return (
    <div className="min-h-screen bg-[#02040a] text-cyan-50 flex flex-col font-sans overflow-hidden">
      {/* HUD Background Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#00a3ff15,transparent_50%)] pointer-events-none"></div>
      
      {/* Top HUD Bar */}
      <header className="h-16 flex items-center justify-between px-10 border-b border-cyan-500/10 backdrop-blur-xl relative z-10">
        <div className="flex items-center gap-6">
          <div className="flex bg-cyan-500/10 p-1.5 rounded-lg border border-cyan-500/20">
            <Menu size={20} className="text-cyan-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-cyan-500/60 font-bold">Vehicle Unit</span>
            <span className="text-sm font-bold tracking-tight">Aero-S Model 4</span>
          </div>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-12">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-display font-black tracking-tighter italic">8:45 <span className="text-sm text-cyan-500/50 not-italic uppercase ml-1">PM</span></span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex flex-col text-right">
            <span className="text-[10px] uppercase tracking-widest text-cyan-500/60 font-bold">Network Status</span>
            <span className="text-sm font-bold text-emerald-400">Secured</span>
          </div>
          <div className="w-10 h-10 rounded-full border border-cyan-500/20 flex items-center justify-center bg-cyan-500/5 cursor-pointer hover:bg-cyan-500/10 transition-colors">
            <User size={20} />
          </div>
        </div>
      </header>

      {/* Main Diagnostic HUD */}
      <main className="flex-grow grid grid-cols-12 gap-0 relative p-6">
        
        {/* Left Telemetry */}
        <div className="col-span-3 flex flex-col justify-between py-10">
          <div className="space-y-12">
            {[
              { label: 'Battery Core', value: '88%', icon: <Battery className="text-emerald-400" />, detail: 'Healthy' },
              { label: 'Power Flow', value: '1.2 kW', icon: <Zap className="text-amber-400" />, detail: 'Efficient' },
              { label: 'Thermal', value: '32° C', icon: <Wind className="text-cyan-400" />, detail: 'Optimal' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-5 group cursor-default">
                <div className="p-3 bg-white/5 border border-white/10 rounded-2xl group-hover:border-cyan-500/30 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">{item.label}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold">{item.value}</span>
                    <span className="text-[10px] text-cyan-500 font-bold">{item.detail}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 bg-cyan-500/5 border border-cyan-500/10 rounded-3xl backdrop-blur-md">
            <h4 className="text-[10px] uppercase tracking-widest text-cyan-500/60 font-bold mb-4">Quick Actions</h4>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-3 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-colors flex flex-col items-center gap-2">
                <Shield size={18} />
                <span className="text-[10px] font-bold">Guard</span>
              </button>
              <button className="p-3 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-colors flex flex-col items-center gap-2">
                <Navigation size={18} />
                <span className="text-[10px] font-bold">Hangar</span>
              </button>
            </div>
          </div>
        </div>

        {/* Center Visualizer */}
        <div className="col-span-6 flex flex-col items-center justify-center relative">
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Visualizer Circles */}
            <div className="w-[450px] h-[450px] rounded-full border-2 border-cyan-500/5 animate-[pulse_4s_infinite]"></div>
            <div className="absolute w-[380px] h-[380px] rounded-full border border-cyan-500/10"></div>
          </div>

          <div className="relative z-10 text-center">
            <div className="flex items-center justify-center mb-2">
              <Activity className="text-cyan-500 animate-pulse" size={40} />
            </div>
            <span className="text-[14px] uppercase tracking-[0.2em] text-cyan-500/60 font-bold block mb-4">DRIVE MODE ACTIVE</span>
            <div className="relative">
              <h2 className="text-[120px] font-display font-black tracking-tighter leading-none text-white italic">D</h2>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></div>
                <span className="text-[10px] font-bold text-emerald-400">READY</span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-10 w-full px-12">
             <div className="flex justify-between items-end border-t border-cyan-500/10 pt-10">
                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-widest text-cyan-500/60 font-bold">Trip Summary</p>
                  <div className="flex gap-8">
                    <div>
                      <span className="text-xl font-bold">124</span>
                      <span className="text-[10px] text-white/40 ml-1">km</span>
                    </div>
                    <div>
                      <span className="text-xl font-bold">45.2</span>
                      <span className="text-[10px] text-white/40 ml-1">Wh/km</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest text-cyan-500/60 font-bold">Destination</p>
                  <p className="text-lg font-bold">Innovation Hub</p>
                  <p className="text-[10px] text-white/40">ETA: 11:15 AM</p>
                </div>
             </div>
          </div>
        </div>

        {/* Right Nav Diagnostics */}
        <div className="col-span-3 flex flex-col justify-between py-10 pl-6 border-l border-white/5">
          <div className="bg-[#0c0f16] border border-white/5 rounded-3xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-3xl pointer-events-none"></div>
            <h4 className="text-[10px] uppercase tracking-widest text-cyan-500/60 font-bold mb-6">Navigation Matrix</h4>
            <div className="space-y-6">
              <div className="relative h-48 w-full bg-white/5 rounded-xl border border-white/5 overflow-hidden">
                 {/* Mock Map Grid */}
                 <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-20">
                    {[...Array(36)].map((_, i) => (
                      <div key={i} className="border-[0.5px] border-cyan-500/20"></div>
                    ))}
                 </div>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-10 h-10 bg-cyan-500/20 rounded-full flex items-center justify-center animate-pulse">
                      <Navigation size={20} className="text-cyan-400" />
                    </div>
                 </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex-grow">
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500 w-[65%]"></div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-cyan-500">65% TO TARGET</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <button className="w-full h-14 bg-cyan-500 text-[#02040a] font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan-500/20">
               <Zap size={20} className="fill-current" />
               OPTIMIZE PERFORMANCE
            </button>
            <button className="w-full h-14 bg-white/5 border border-white/10 text-white font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-white/10 transition-colors">
               <Settings size={20} />
               FLEET SETTINGS
            </button>
          </div>
        </div>

      </main>

      {/* Bottom status bar */}
      <footer className="h-12 border-t border-cyan-500/10 flex items-center justify-between px-10 backdrop-blur-xl relative z-20">
        <div className="flex items-center gap-6 text-[10px] font-bold tracking-widest text-white/30 uppercase">
          <span>O2 Diagnostic: OK</span>
          <span className="text-cyan-500/50">●</span>
          <span>Engine Core: Stable</span>
          <span className="text-cyan-500/50">●</span>
          <span>Drive Assist: Active</span>
        </div>
        <div className="flex items-center gap-4">
          <ChevronUp size={16} className="text-cyan-500 animate-bounce" />
          <span className="text-[10px] font-bold tracking-widest text-white/40 uppercase">Pull up for advanced telemetry</span>
        </div>
      </footer>
    </div>
  )
}

export default AeroDrive
