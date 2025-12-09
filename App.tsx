import React, { useState } from 'react';
import { Home, ClipboardList, Utensils, LogOut, Bell, User, Phone, Zap } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Complaints from './pages/Complaints';
import Mess from './pages/Mess';
import Outpass from './pages/Outpass';
import Notices from './pages/Notices';
import Emergency from './pages/Emergency';
import Profile from './pages/Profile'; // Combined Room/Roommate info
import Utilities from './pages/Utilities'; // Wifi/Electricity

// Navigation Types
export type Tab = 'dashboard' | 'complaints' | 'mess' | 'outpass' | 'notices' | 'emergency' | 'profile' | 'utilities';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard setActiveTab={setActiveTab} />;
      case 'complaints': return <Complaints />;
      case 'mess': return <Mess />;
      case 'outpass': return <Outpass />;
      case 'notices': return <Notices />;
      case 'emergency': return <Emergency />;
      case 'profile': return <Profile />;
      case 'utilities': return <Utilities />;
      default: return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  const NavItem = ({ tab, icon: Icon, label }: { tab: Tab; icon: React.ElementType; label: string }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex flex-col items-center justify-center w-full py-3 space-y-1 transition-colors duration-200 
        ${activeTab === tab ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'}`}
    >
      <Icon size={24} strokeWidth={activeTab === tab ? 2.5 : 2} />
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 h-screen sticky top-0 p-4">
        <div className="flex items-center gap-3 px-2 mb-8 mt-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Home className="text-white" size={18} />
          </div>
          <h1 className="text-xl font-bold text-slate-800">HostelOne</h1>
        </div>
        
        <nav className="flex-1 space-y-1">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: Home },
            { id: 'complaints', label: 'Complaints', icon: ClipboardList },
            { id: 'mess', label: 'Mess Hall', icon: Utensils },
            { id: 'notices', label: 'Notices', icon: Bell },
            { id: 'outpass', label: 'Outpass', icon: LogOut },
            { id: 'utilities', label: 'Utilities', icon: Zap },
            { id: 'profile', label: 'My Room', icon: User },
            { id: 'emergency', label: 'Emergency', icon: Phone },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as Tab)}
              className={`flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === item.id 
                  ? 'bg-indigo-50 text-indigo-700' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <item.icon size={20} className="mr-3" />
              {item.label}
            </button>
          ))}
        </nav>
        
        <div className="mt-auto pt-6 border-t border-slate-100">
          <div className="flex items-center gap-3 px-2">
            <img src="https://picsum.photos/40/40" alt="Profile" className="w-8 h-8 rounded-full" />
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-slate-800">Alex Chen</span>
              <span className="text-xs text-slate-500">Room 304-B</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 pb-20 md:pb-0 h-screen overflow-y-auto no-scrollbar">
        <div className="max-w-4xl mx-auto p-4 md:p-8">
           {renderContent()}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-50 px-2 pb-safe">
        <div className="flex justify-around items-center">
          <NavItem tab="dashboard" icon={Home} label="Home" />
          <NavItem tab="complaints" icon={ClipboardList} label="Issues" />
          <NavItem tab="mess" icon={Utensils} label="Mess" />
          <NavItem tab="notices" icon={Bell} label="Notices" />
          <NavItem tab="profile" icon={User} label="Profile" />
        </div>
      </nav>
    </div>
  );
};

export default App;