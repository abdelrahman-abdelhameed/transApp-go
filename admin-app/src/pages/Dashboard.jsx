import React from 'react';
import { Users, DollarSign, TrendingUp, Package } from 'lucide-react';

export default function Dashboard() {
    return (
        <div className="space-y-8 animate-fade-in">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Shipments"
                    value="1,248"
                    change="+12.5%"
                    icon={Package}
                    color="cyan"
                />
                <StatCard
                    title="Active Users"
                    value="843"
                    change="+5.2%"
                    icon={Users}
                    color="blue"
                />
                <StatCard
                    title="Revenue"
                    value="$42,500"
                    change="+8.1%"
                    icon={DollarSign}
                    color="purple"
                />
                <StatCard
                    title="Growth"
                    value="24.3%"
                    change="+2.4%"
                    icon={TrendingUp}
                    color="emerald"
                />
            </div>

            {/* Recent Activity Section (Placeholder) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-card rounded-2xl p-6 border border-white/5">
                    <h3 className="text-lg font-semibold mb-6 flex items-center space-x-2">
                        <span className="h-2 w-2 rounded-full bg-cyan-400"></span>
                        <span>Recent Shipments</span>
                    </h3>
                    <div className="space-y-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                                <div className="flex items-center space-x-4">
                                    <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
                                        <Package className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-white">Consignment #{2000 + i}</p>
                                        <p className="text-xs text-slate-400">New York &rarr; London</p>
                                    </div>
                                </div>
                                <span className="px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                                    In Transit
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-card rounded-2xl p-6 border border-white/5">
                    <h3 className="text-lg font-semibold mb-6">System Status</h3>
                    <div className="space-y-6">
                        <StatusItem label="API Uptime" value="99.9%" color="bg-emerald-400" />
                        <StatusItem label="Server Load" value="34%" color="bg-cyan-400" />
                        <StatusItem label="Database" value="Optimal" color="bg-blue-400" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, change, icon: Icon, color }) {
    const colorClasses = {
        cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20 group-hover:border-cyan-500/50',
        blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20 group-hover:border-blue-500/50',
        purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20 group-hover:border-purple-500/50',
        emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20 group-hover:border-emerald-500/50',
    };

    return (
        <div className={`group p-6 rounded-2xl bg-slate-900/40 border border-white/5 hover:bg-slate-900/60 transition-all duration-300 relative overflow-hidden backdrop-blur-md`}>
            {/* Glow Effect */}
            <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl opacity-20 transition-opacity group-hover:opacity-40 bg-${color}-500`} />

            <div className="relative z-10 flex justify-between items-start">
                <div>
                    <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
                    <h4 className="text-3xl font-bold text-white tracking-tight">{value}</h4>
                </div>
                <div className={`p-3 rounded-xl ${colorClasses[color]} border transition-colors`}>
                    <Icon className="h-6 w-6" />
                </div>
            </div>

            <div className="relative z-10 mt-4 flex items-center text-sm">
                <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md font-medium">{change}</span>
                <span className="text-slate-500 ml-2">from last month</span>
            </div>
        </div>
    );
}

function StatusItem({ label, value, color }) {
    return (
        <div>
            <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-400">{label}</span>
                <span className="text-white font-medium">{value}</span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${color} w-[${value === 'Optimal' ? '100%' : value}]`} style={{ width: value === 'Optimal' ? '100%' : value }}></div>
            </div>
        </div>
    );
}
