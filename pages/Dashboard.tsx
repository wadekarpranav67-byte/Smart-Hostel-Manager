import React from 'react';
import { Card, Badge, Button } from '../components/UI';
import { MOCK_NOTICES, MOCK_MENU, MOCK_COMPLAINTS } from '../constants';
import { ArrowRight, Utensils, Zap, Wifi, Megaphone } from 'lucide-react';
import { Tab } from '../App';

interface DashboardProps {
  setActiveTab: (tab: Tab) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setActiveTab }) => {
  const importantNotices = MOCK_NOTICES.filter(n => n.isImportant);
  const todaysMenu = MOCK_MENU; // In real app, filter by day

  return (
    <div className="space-y-6 animate-fade-in">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Good Morning, Alex 👋</h1>
        <p className="text-slate-500">Here's what's happening in your hostel today.</p>
      </header>

      {/* Utilities Status Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 flex items-center gap-3">
          <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600"><Wifi size={20} /></div>
          <div><p className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">Wi-Fi</p><p className="text-sm font-bold text-emerald-900">Online</p></div>
        </div>
        <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 flex items-center gap-3">
          <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600"><Zap size={20} /></div>
          <div><p className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">Power</p><p className="text-sm font-bold text-emerald-900">Stable</p></div>
        </div>
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg text-blue-600"><Utensils size={20} /></div>
            <div><p className="text-xs font-semibold text-blue-800 uppercase tracking-wider">Mess</p><p className="text-sm font-bold text-blue-900">Open</p></div>
        </div>
        <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 flex items-center gap-3">
             <div className="bg-purple-100 p-2 rounded-lg text-purple-600"><Megaphone size={20} /></div>
             <div><p className="text-xs font-semibold text-purple-800 uppercase tracking-wider">New Notices</p><p className="text-sm font-bold text-purple-900">3 Active</p></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Important Notices */}
        <Card className="col-span-1 md:col-span-2" title="Important Notices">
          <div className="space-y-4">
            {importantNotices.map(notice => (
              <div key={notice.id} className="flex gap-4 p-3 rounded-lg bg-amber-50 border border-amber-100">
                <div className="mt-1 min-w-[4px] bg-amber-400 rounded-full h-10"></div>
                <div>
                  <h4 className="font-semibold text-amber-900">{notice.title}</h4>
                  <p className="text-sm text-amber-800/80 line-clamp-2">{notice.content}</p>
                </div>
              </div>
            ))}
            <Button variant="ghost" className="w-full mt-2" onClick={() => setActiveTab('notices')}>
              View All Notices <ArrowRight size={16} />
            </Button>
          </div>
        </Card>

        {/* Today's Menu Highlight */}
        <Card title="Next Meal">
           {/* Assuming it's Lunch time */}
           <div className="text-center py-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">LUNCH • 12:30 PM</span>
              <h3 className="text-xl font-bold text-slate-800 mt-2">{todaysMenu.find(m => m.type === 'Lunch')?.name}</h3>
              <p className="text-slate-500 text-sm mt-1">{todaysMenu.find(m => m.type === 'Lunch')?.description}</p>
              <Button variant="outline" className="w-full mt-6" onClick={() => setActiveTab('mess')}>
                View Full Menu
              </Button>
           </div>
        </Card>
      </div>

      {/* Recent Complaints */}
      <Card title="My Active Complaints">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Issue</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Date</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_COMPLAINTS.slice(0, 3).map(complaint => (
                <tr key={complaint.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                  <td className="px-4 py-3 font-medium text-slate-700">{complaint.category}</td>
                  <td className="px-4 py-3 text-slate-600">{complaint.title}</td>
                  <td className="px-4 py-3">
                    <Badge color={complaint.status === 'Resolved' ? 'green' : complaint.status === 'In Progress' ? 'blue' : 'yellow'}>
                      {complaint.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right text-slate-500">
                    {complaint.createdAt.toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Button variant="ghost" className="w-full mt-4" onClick={() => setActiveTab('complaints')}>
            Report New Issue <ArrowRight size={16} />
        </Button>
      </Card>
    </div>
  );
};

export default Dashboard;