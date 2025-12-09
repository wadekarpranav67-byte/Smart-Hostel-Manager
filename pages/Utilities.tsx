import React from 'react';
import { Card } from '../components/UI';
import { Wifi, Zap, Droplets } from 'lucide-react';

const Utilities: React.FC = () => {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-900">Utilities Status</h2>
      </header>

      <div className="space-y-4">
        <Card className="border-l-4 border-l-emerald-500">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                <Wifi size={24} />
             </div>
             <div>
                <h3 className="text-lg font-bold text-slate-800">Wi-Fi Network</h3>
                <p className="text-slate-500">Status: <span className="text-emerald-600 font-semibold">Online</span></p>
             </div>
          </div>
          <div className="mt-4 pl-16 text-sm text-slate-600 space-y-1">
             <p><span className="font-semibold">SSID:</span> Hostel_Block_A_3F</p>
             <p><span className="font-semibold">Speed:</span> 120 Mbps</p>
          </div>
        </Card>

        <Card className="border-l-4 border-l-emerald-500">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                <Zap size={24} />
             </div>
             <div>
                <h3 className="text-lg font-bold text-slate-800">Electricity</h3>
                <p className="text-slate-500">Status: <span className="text-emerald-600 font-semibold">Stable</span></p>
             </div>
          </div>
          <div className="mt-4 pl-16 text-sm text-slate-600 space-y-1">
             <p>No scheduled power cuts for today.</p>
             <p className="text-xs text-slate-400 mt-2">Backup Generator: Ready</p>
          </div>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
                <Droplets size={24} />
             </div>
             <div>
                <h3 className="text-lg font-bold text-slate-800">Water Supply</h3>
                <p className="text-slate-500">Status: <span className="text-yellow-600 font-semibold">Maintenance</span></p>
             </div>
          </div>
          <div className="mt-4 pl-16 text-sm text-slate-600 space-y-1">
             <p className="bg-yellow-50 p-2 rounded text-yellow-800 border border-yellow-100">
                Water tank cleaning scheduled from 2:00 PM to 4:00 PM today.
             </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Utilities;