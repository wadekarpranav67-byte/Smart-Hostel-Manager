import React from 'react';
import { Card, Badge } from '../components/UI';
import { User, Mail, Hash, Users } from 'lucide-react';

const Profile: React.FC = () => {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-900">My Room & Profile</h2>
      </header>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Student Info */}
        <Card className="md:col-span-1 text-center py-8">
           <div className="w-24 h-24 bg-slate-200 rounded-full mx-auto mb-4 overflow-hidden">
             <img src="https://picsum.photos/200/200" alt="Profile" className="w-full h-full object-cover" />
           </div>
           <h3 className="text-xl font-bold text-slate-800">Alex Chen</h3>
           <p className="text-slate-500 mb-4">Computer Science, 2nd Year</p>
           <Badge color="green">Hostel Fee Paid</Badge>
           
           <div className="mt-8 space-y-3 text-left">
             <div className="flex items-center gap-3 text-slate-600 p-2 hover:bg-slate-50 rounded">
                <Mail size={18} /> <span>alex.chen@university.edu</span>
             </div>
             <div className="flex items-center gap-3 text-slate-600 p-2 hover:bg-slate-50 rounded">
                <Hash size={18} /> <span>ID: 2023CS101</span>
             </div>
           </div>
        </Card>

        {/* Room Info */}
        <div className="md:col-span-2 space-y-6">
           <Card title="Room Details">
              <div className="grid grid-cols-2 gap-4 mb-6">
                 <div className="bg-indigo-50 p-4 rounded-xl">
                    <p className="text-xs font-bold text-indigo-600 uppercase">Room Number</p>
                    <p className="text-2xl font-bold text-slate-800">304-B</p>
                 </div>
                 <div className="bg-indigo-50 p-4 rounded-xl">
                    <p className="text-xs font-bold text-indigo-600 uppercase">Block</p>
                    <p className="text-2xl font-bold text-slate-800">Block A</p>
                 </div>
                 <div className="bg-slate-50 p-4 rounded-xl">
                    <p className="text-xs font-bold text-slate-500 uppercase">Floor</p>
                    <p className="text-lg font-bold text-slate-800">3rd Floor</p>
                 </div>
                 <div className="bg-slate-50 p-4 rounded-xl">
                    <p className="text-xs font-bold text-slate-500 uppercase">Type</p>
                    <p className="text-lg font-bold text-slate-800">Double Sharing</p>
                 </div>
              </div>

              <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                 <Users size={18} className="text-indigo-600"/> Roommate
              </h4>
              <div className="flex items-center gap-4 bg-white border border-slate-200 p-3 rounded-lg">
                 <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500">R</div>
                 <div>
                    <p className="font-semibold text-slate-800">Rahul Verma</p>
                    <p className="text-xs text-slate-500">Mechanical Eng, 2nd Year</p>
                 </div>
                 <a href="tel:+" className="ml-auto p-2 text-indigo-600 hover:bg-indigo-50 rounded-full">
                    <User size={20} />
                 </a>
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;