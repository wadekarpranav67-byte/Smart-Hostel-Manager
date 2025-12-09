import React, { useState } from 'react';
import { Card, Button, Input, Badge } from '../components/UI';
import { MOCK_OUTPASSES } from '../constants';
import { LogOut, Calendar, MapPin, Clock } from 'lucide-react';

const Outpass: React.FC = () => {
  const [requests, setRequests] = useState(MOCK_OUTPASSES);
  const [formData, setFormData] = useState({ destination: '', reason: '', fromDate: '', toDate: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRequests([{
        id: `OP-${Math.floor(Math.random() * 1000)}`,
        ...formData,
        status: 'Pending'
    }, ...requests]);
    setFormData({ destination: '', reason: '', fromDate: '', toDate: '' });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-900">Outpass Requests</h2>
        <p className="text-slate-500">Apply for leave or overnight stay permissions.</p>
      </header>

      <Card title="New Application">
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
          <div className="col-span-2 md:col-span-1">
             <Input 
                label="Destination" 
                placeholder="Where are you going?" 
                value={formData.destination} 
                onChange={e => setFormData({...formData, destination: e.target.value})}
                required
             />
          </div>
          <div className="col-span-2 md:col-span-1">
             <Input 
                label="Reason" 
                placeholder="Purpose of visit" 
                value={formData.reason} 
                onChange={e => setFormData({...formData, reason: e.target.value})}
                required
             />
          </div>
          <Input 
             label="From Date" 
             type="date" 
             value={formData.fromDate} 
             onChange={e => setFormData({...formData, fromDate: e.target.value})}
             required
          />
          <Input 
             label="To Date" 
             type="date" 
             value={formData.toDate} 
             onChange={e => setFormData({...formData, toDate: e.target.value})}
             required
          />
          <div className="col-span-2 mt-2">
             <Button type="submit" className="w-full md:w-auto">Submit Request</Button>
          </div>
        </form>
      </Card>

      <div className="space-y-4">
        <h3 className="font-semibold text-slate-800">Request History</h3>
        {requests.map((req) => (
          <div key={req.id} className="bg-white p-4 rounded-xl border border-slate-100 flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div className="space-y-2">
               <div className="flex items-center gap-2">
                 <span className="font-bold text-slate-800">#{req.id}</span>
                 <Badge color={req.status === 'Approved' ? 'green' : req.status === 'Rejected' ? 'red' : 'yellow'}>{req.status}</Badge>
               </div>
               <div className="flex items-center gap-4 text-sm text-slate-600">
                  <span className="flex items-center gap-1"><MapPin size={14}/> {req.destination}</span>
                  <span className="flex items-center gap-1"><Clock size={14}/> {req.reason}</span>
               </div>
            </div>
            
            <div className="bg-slate-50 px-4 py-2 rounded-lg flex items-center gap-3 text-sm border border-slate-100">
               <Calendar size={16} className="text-indigo-500" />
               <div className="flex flex-col">
                 <span className="text-xs text-slate-500 uppercase">Duration</span>
                 <span className="font-medium text-slate-700">{req.fromDate} <span className="text-slate-400 mx-1">to</span> {req.toDate}</span>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Outpass;