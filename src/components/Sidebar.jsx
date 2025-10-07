import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, Ticket, Users, BookOpen, Plug, BarChart3, TrendingUp, FileText, MessageCircle, 
  HelpCircle, Settings, Search, ChevronDown, ChevronRight, MoreVertical
} from 'lucide-react';

const Sidebar = () => {
  const [expandedItems, setExpandedItems] = useState(['tickets']);

  const toggleExpand = (item) => {
    setExpandedItems(prev => 
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const mainNav = [
    { id: 'overview', label: 'Overview', icon: Home },
    { 
      id: 'tickets', 
      label: 'Tickets', 
      icon: Ticket,
      children: [
        { id: 'all-queue', label: 'All / My Queue' },
        { id: 'sla-breach', label: 'SLA Breach Risk' },
        { id: 'escalations', label: 'Escalations' }
      ]
    },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'agents', label: 'Agents & Teams', icon: Users },
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen },
    { id: 'integrations', label: 'Integrations', icon: Plug }
  ];

  const analyticsNav = [
    { id: 'sla-compliance', label: 'SLA Compliance', icon: BarChart3 },
    { id: 'csat', label: 'CSAT & NPS', icon: TrendingUp },
    { id: 'workload', label: 'Workload Analytics', icon: TrendingUp },
    { id: 'reports', label: 'Reports', icon: FileText }
  ];

  const supportNav = [
    { id: 'feedback', label: 'Feedback', icon: MessageCircle },
    { id: 'help', label: 'Help & Support', icon: HelpCircle },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const toPath = (id) => `/${id === 'agents' ? 'agents' : id}`;

  return (
    <div className="w-16 lg:w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-0 lg:gap-2 mb-4 justify-center lg:justify-start">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold">K</div>
          <span className="font-semibold text-lg hidden lg:inline">Kravio</span>
        </div>
        <div className="relative hidden lg:block">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search anything" 
            className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <span className="absolute right-3 top-2.5 text-xs text-gray-400">⌘ K</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <div className="px-1 lg:px-3 mb-6">
          <p className="text-xs font-semibold text-gray-500 mb-2 px-2 hidden lg:block">MAIN NAVIGATION</p>
          {mainNav.map(item => (
            <div key={item.id}>
              <NavLink
                to={toPath(item.id)}
                onClick={() => { if (item.children) toggleExpand(item.id); }}
                title={item.label}
                className={({ isActive }) => `w-full flex items-center lg:gap-3 gap-0 px-0 lg:px-3 py-2 rounded-lg text-sm transition-colors justify-center lg:justify-start ${
                  isActive ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span className="flex-1 text-left hidden lg:inline">{item.label}</span>
                {item.children && (
                  expandedItems.includes(item.id) ? <ChevronDown className="w-4 h-4 hidden lg:inline" /> : <ChevronRight className="w-4 h-4 hidden lg:inline" />
                )}
              </NavLink>
              {item.children && expandedItems.includes(item.id) && (
                <div className="ml-7 mt-1 space-y-1 hidden lg:block">
                  {item.children.map(child => (
                    <NavLink
                      key={child.id}
                      to={`/tickets/${child.id}`}
                      className={({ isActive }) => `w-full block text-left px-3 py-1.5 text-sm rounded-lg ${isActive ? 'text-gray-900 bg-gray-100' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}`}
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="px-1 lg:px-3 mb-6">
          <p className="text-xs font-semibold text-gray-500 mb-2 px-2 hidden lg:block">ANALYTICS & INSIGHTS</p>
          {analyticsNav.map(item => (
            <NavLink
              key={item.id}
              to={toPath(item.id)}
              title={item.label}
              className={({ isActive }) => `w-full flex items-center lg:gap-3 gap-0 px-0 lg:px-3 py-2 rounded-lg text-sm transition-colors justify-center lg:justify-start ${
                isActive ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span className="hidden lg:inline">{item.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="px-1 lg:px-3">
          <p className="text-xs font-semibold text-gray-500 mb-2 px-2 hidden lg:block">SUPPORT</p>
          {supportNav.map(item => (
            <NavLink
              key={item.id}
              to={toPath(item.id)}
              title={item.label}
              className={({ isActive }) => `w-full flex items-center lg:gap-3 gap-0 px-0 lg:px-3 py-2 rounded-lg text-sm transition-colors justify-center lg:justify-start ${
                isActive ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span className="hidden lg:inline">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-0 lg:gap-3 justify-center lg:justify-start">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
            SW
          </div>
          <div className="flex-1 hidden lg:block">
            <p className="text-sm font-medium text-gray-900">Samantha Walker</p>
            <p className="text-xs text-gray-500">samwalker@gmail.com</p>
          </div>
          <MoreVertical className="w-4 h-4 text-gray-400 hidden lg:block" />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;


