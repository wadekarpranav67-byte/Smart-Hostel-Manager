import React from 'react';
import { MOCK_CONTACTS } from '../constants';
import { Phone, ShieldAlert } from 'lucide-react';
import { Card } from '../components/UI';

const Emergency: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="flex items-center gap-3 text-red-600">
        <ShieldAlert size={32} />
        <div>
           <h2 className="text-2xl font-bold text-slate-900">Emergency Contacts</h2>
           <p className="text-slate-500">Important numbers available 24/7.</p>
        </div>
      </header>

      <div className="grid md:grid-cols-2 gap-4">
        {MOCK_CONTACTS.map((contact, idx) => (
          <Card key={idx} className={contact.isEmergency ? 'border-red-100 bg-red-50/50' : ''}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-800 text-lg">{contact.name}</h3>
                <p className="text-slate-500 text-sm">{contact.role}</p>
              </div>
              <a 
                href={`tel:${contact.phone}`} 
                className={`p-3 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95 ${
                    contact.isEmergency ? 'bg-red-600 text-white shadow-red-200 shadow-lg' : 'bg-indigo-100 text-indigo-600'
                }`}
              >
                <Phone size={20} />
              </a>
            </div>
            <div className="mt-4 font-mono text-lg font-semibold tracking-wide text-slate-700">
                {contact.phone}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Emergency;