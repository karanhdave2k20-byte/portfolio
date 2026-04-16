import { useState } from 'react'
import { Coffee, ShoppingCart, Users, TrendingUp, Search, Bell, Settings, LogOut, ChevronRight, Star } from 'lucide-react'

const BeanBrewCafe = () => {
  const [activeTab, setActiveTab] = useState('dashboard')

  const stats = [
    { label: "Today's Sales", value: "$2,485.50", change: "+12.5%", icon: <TrendingUp size={20} /> },
    { label: "Total Orders", value: "189", change: "+8.2%", icon: <ShoppingCart size={20} /> },
    { label: "New Customers", value: "24", change: "+4.1%", icon: <Users size={20} /> },
  ]

  const menuItems = [
    { name: 'Caramel Macchiato', price: '$4.50', category: 'Coffee', stock: 45, image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=200&auto=format&fit=crop' },
    { name: 'Artisan Latte', price: '$3.75', category: 'Coffee', stock: 32, image: 'https://images.unsplash.com/photo-1541167760496-162956ed8521?q=80&w=200&auto=format&fit=crop' },
    { name: 'Almond Croissant', price: '$3.50', category: 'Bakery', stock: 12, image: 'https://images.unsplash.com/photo-1555507036-ab10db0366fe?q=80&w=200&auto=format&fit=crop' },
    { name: 'Chocolate Muffin', price: '$2.95', category: 'Bakery', stock: 28, image: 'https://images.unsplash.com/photo-1582298538104-fe2e74c27f59?q=80&w=200&auto=format&fit=crop' },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-slate-200 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-[#0f0f11] flex flex-col p-6">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="p-2 bg-amber-500/10 rounded-xl text-amber-500">
            <Coffee size={24} />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white">Bean & Brew</span>
        </div>

        <nav className="flex-grow space-y-1">
          {['Dashboard', 'Live Menu', 'Orders', 'Staff', 'Analytics', 'Inventory'].map((item) => (
            <button
              key={item}
              onClick={() => setActiveTab(item.toLowerCase())}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.toLowerCase() 
                ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' 
                : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
              }`}
            >
              {item === 'Dashboard' && <TrendingUp size={18} />}
              {item === 'Live Menu' && <Coffee size={18} />}
              {item === 'Orders' && <ShoppingCart size={18} />}
              {item === 'Staff' && <Users size={18} />}
              {item === 'Analytics' && <Star size={18} />}
              {item === 'Inventory' && <Settings size={18} />}
              {item}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-white/5 space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 hover:text-slate-300 hover:bg-white/5">
            <Settings size={18} /> Settings
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-500/70 hover:text-rose-400 hover:bg-rose-500/5">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow overflow-y-auto">
        <header className="h-20 border-bottom border-white/5 flex items-center justify-between px-10 bg-[#0a0a0b]/80 backdrop-blur-md sticky top-0 z-10">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search anything..." 
              className="w-full bg-white/5 border border-white/5 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-amber-500/30 transition-colors"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:bg-white/10 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-amber-500 rounded-full border-2 border-[#0a0a0b]"></span>
            </button>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-400 border border-amber-400/20 shadow-lg shadow-amber-500/20"></div>
          </div>
        </header>

        <div className="p-10 space-y-10">
          <section>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-display font-bold text-white mb-2">Central Operations Terminal</h1>
                <p className="text-slate-500 text-sm">Welcome back, Admin. Here's what's happening today.</p>
              </div>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-white/5 border border-white/5 rounded-xl text-sm font-semibold hover:bg-white/10 transition-colors">Export Report</button>
                <button className="px-4 py-2 bg-amber-500 text-[#0a0a0b] font-bold rounded-xl text-sm shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-transform active:scale-[0.98]">New Order</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="p-6 rounded-3xl bg-[#0f0f11] border border-white/5 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 text-white/5 group-hover:text-amber-500/10 transition-colors">
                    {stat.icon}
                  </div>
                  <p className="text-slate-500 text-sm font-medium mb-1">{stat.label}</p>
                  <div className="flex items-end gap-3">
                    <h3 className="text-3xl font-bold text-white tracking-tight">{stat.value}</h3>
                    <span className="text-emerald-400 text-xs font-bold mb-1.5">{stat.change}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Live Menu Overview */}
            <section className="p-8 rounded-3xl bg-[#0f0f11] border border-white/5">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-white">Live Menu Overview</h2>
                <button className="text-sm font-semibold text-amber-500 hover:text-amber-400 transition-colors flex items-center gap-1">View Full Menu <ChevronRight size={16} /></button>
              </div>
              <div className="space-y-4">
                {menuItems.map((item) => (
                  <div key={item.name} className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors group cursor-default">
                    <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover grayscale-[20%] group-hover:grayscale-0 transition-all shadow-inner" />
                    <div className="flex-grow">
                      <h4 className="text-sm font-bold text-white mb-0.5">{item.name}</h4>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-bold text-slate-500 px-1.5 py-0.5 bg-white/5 rounded">{item.category}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-white mb-0.5">{item.price}</p>
                      <p className={`text-[10px] font-bold ${item.stock < 15 ? 'text-amber-400' : 'text-slate-500'}`}>Stock: {item.stock}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Current Orders Queue */}
            <section className="p-8 rounded-3xl bg-[#0f0f11] border border-white/5">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-white">Current Orders Queue</h2>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-amber-500/10 text-amber-500 text-[10px] font-bold rounded">LIVE</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5 text-left">
                      <th className="pb-4 text-[10px] uppercase font-bold text-slate-500 tracking-wider">Order ID</th>
                      <th className="pb-4 text-[10px] uppercase font-bold text-slate-500 tracking-wider">Item</th>
                      <th className="pb-4 text-[10px] uppercase font-bold text-slate-500 tracking-wider">Status</th>
                      <th className="pb-4 text-right"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {[
                      { id: '#O-342', item: '2x Latte', status: 'Preparing' },
                      { id: '#O-341', item: '1x Espresso', status: 'Ready' },
                      { id: '#O-340', item: '3x Muffin', status: 'Pending' },
                      { id: '#O-339', item: '1x Croissant', status: 'Preparing' },
                    ].map((order) => (
                      <tr key={order.id} className="group">
                        <td className="py-4 text-sm font-medium text-slate-400">{order.id}</td>
                        <td className="py-4 text-sm font-bold text-white">{order.item}</td>
                        <td className="py-4">
                          <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full ${
                            order.status === 'Preparing' ? 'bg-amber-500/10 text-amber-500' :
                            order.status === 'Ready' ? 'bg-emerald-500/10 text-emerald-400' :
                            'bg-slate-500/10 text-slate-500'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <button className="text-[10px] font-bold text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity">Details</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}

export default BeanBrewCafe
