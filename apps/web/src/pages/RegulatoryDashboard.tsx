import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { 
  Globe, 
  FileText, 
  Layers, 
  Zap,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  ShieldCheck,
  Search
} from 'lucide-react';

const changeData = [
  { name: 'Jan', changes: 45, impact: 82 },
  { name: 'Feb', changes: 52, impact: 75 },
  { name: 'Mar', changes: 38, impact: 90 },
  { name: 'Apr', changes: 65, impact: 88 },
  { name: 'May', changes: 48, impact: 84 },
  { name: 'Jun', changes: 55, impact: 86 },
];

const KPI_CARDS = [
  { title: 'Ingested Updates', value: '1,284', trend: 'Global Feed', color: 'amber', icon: FileText },
  { title: 'Pending Assessments', value: '18', trend: '-4 last 24h', color: 'amber', icon: Zap },
  { title: 'High Impact Changes', value: '42', trend: '+12% MoM', color: 'indigo', icon: BarChart3 },
  { title: 'Global Compliance Rate', value: '94.2%', trend: 'Verified', color: 'amber', icon: ShieldCheck },
];

const RegulatoryDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Regulatory Change Intelligence</h1>
          <p className="text-slate-400">Continuous monitoring and impact analysis of global regulatory updates.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
            Export Monthly Report
          </button>
          <button className="bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
            Manual Ingestion
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {KPI_CARDS.map((card) => (
          <div key={card.title} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative group hover:border-slate-700 transition-all">
            <div className="flex justify-between items-start">
              <div className={`p-2 bg-${card.color}-600/10 rounded-lg`}>
                <card.icon className={`w-6 h-6 text-${card.color}-400`} />
              </div>
              <div className={`text-xs font-medium ${card.trend.startsWith('+') ? 'text-amber-400' : 'text-slate-400'}`}>
                {card.trend}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-slate-500 font-medium">{card.title}</p>
              <p className="text-3xl font-bold text-white mt-1">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Change Velocity Graph */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6">Regulatory Change Velocity vs Impact</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={changeData}>
                <defs>
                  <linearGradient id="colorChanges" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="changes" stroke="#f59e0b" fill="url(#colorChanges)" name="Volume of Changes" />
                <Area type="monotone" dataKey="impact" stroke="#6366f1" fill="transparent" strokeDasharray="5 5" name="Impact Avg (%)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Global Jurisdiction Health */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6">Jurisdiction Impact Heatmap</h3>
          <div className="flex-1 space-y-6">
            {[
              { name: 'European Union (GDPR/AI)', count: 42, color: 'bg-amber-500' },
              { name: 'USA (SEC/DOJ)', count: 28, color: 'bg-indigo-500' },
              { name: 'United Kingdom (FCA)', count: 15, color: 'bg-blue-500' },
              { name: 'APAC (MAS/HKMA)', count: 12, color: 'bg-slate-500' },
            ].map((jur) => (
              <div key={jur.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300 font-medium">{jur.name}</span>
                  <span className="text-slate-400">{jur.count} Changes</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${jur.color}`} style={{ width: `${(jur.count/42)*100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Regulatory Feed */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Live Regulatory Update Stream</h3>
          <button className="text-amber-400 hover:text-amber-300 text-sm font-medium">View All Updates</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">Regulation</th>
                <th className="px-6 py-4 font-semibold">Jurisdiction</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Impact</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {[
                { title: 'EU AI Act v2.1 Final', jur: 'EU', cat: 'DATA_PRIVACY', impact: '88', status: 'ASSESSING' },
                { title: 'SEC Cyber Disclosure Rules', jur: 'USA', cat: 'SECURITY', impact: '92', status: 'REMEDIATING' },
                { title: 'MAS Resilience Guidelines', jur: 'APAC', cat: 'OPERATIONAL', impact: '45', status: 'WATCHING' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-800/50 transition-all group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Search className="w-4 h-4 text-amber-400" />
                      <span className="text-sm font-medium text-slate-300">{row.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-mono text-slate-400">{row.jur}</td>
                  <td className="px-6 py-4 text-xs text-slate-300 font-bold uppercase tracking-tight">{row.cat}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-500" style={{ width: `${row.impact}%` }}></div>
                      </div>
                      <span className="text-xs text-slate-500">{row.impact}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold uppercase bg-slate-800 px-2 py-1 rounded border border-slate-700 ${
                      row.status === 'ASSESSING' ? 'text-amber-400' : row.status === 'REMEDIATING' ? 'text-indigo-400' : 'text-slate-400'
                    }`}>{row.status}</span>
                  </td>
                  <td className="px-6 py-4 text-xs text-amber-500 font-bold uppercase cursor-pointer hover:text-amber-400 transition-colors">
                    Analyze Impact
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RegulatoryDashboard;
