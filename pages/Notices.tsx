import React from 'react';
import { Card, Badge } from '../components/UI';
import { MOCK_NOTICES } from '../constants';
import { Bell, Calendar } from 'lucide-react';

const Notices: React.FC = () => {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-900">Notice Board</h2>
        <p className="text-slate-500">Stay updated with latest announcements and rules.</p>
      </header>

      <div className="grid gap-4">
        {MOCK_NOTICES.map((notice) => (
          <Card key={notice.id} className={notice.isImportant ? 'border-amber-200 bg-amber-50/30' : ''}>
            <div className="flex gap-4">
              <div className={`p-3 rounded-full h-fit shrink-0 ${notice.isImportant ? 'bg-amber-100 text-amber-600' : 'bg-indigo-50 text-indigo-600'}`}>
                <Bell size={24} />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex justify-between items-start">
                   <h3 className="text-lg font-bold text-slate-800">{notice.title}</h3>
                   <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Calendar size={14} />
                      {new Date(notice.date).toLocaleDateString()}
                   </div>
                </div>
                
                <div className="flex gap-2">
                   <Badge color={notice.type === 'Event' ? 'green' : notice.type === 'Rule' ? 'red' : 'blue'}>{notice.type}</Badge>
                   {notice.isImportant && <Badge color="yellow">Important</Badge>}
                </div>

                <p className="text-slate-600 leading-relaxed">
                  {notice.content}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Notices;