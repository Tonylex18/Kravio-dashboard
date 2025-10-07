import React, { useState } from 'react';
import { Ticket, UserPlus, RefreshCw, AlertCircle, BookOpenCheck, Star, Search, Bell } from 'lucide-react';

const ActivityFeed = () => {
  const [activeTab, setActiveTab] = useState('today');

  const activities = [
    { id: 1, type: 'ticket', icon: Ticket, title: 'Ticket Updated', subtitle: 'Ticket #2319 SLA updated', time: '11:20 AM', color: 'blue' },
    { id: 2, type: 'client', icon: UserPlus, title: 'New Client Added', subtitle: 'PT. Alpha Indonesia registered', time: '11:15 AM', color: 'green' },
    { id: 3, type: 'agent', icon: RefreshCw, title: 'Agent Reassigned', subtitle: 'Ticket #2322 moved to Michael Wong', time: '11:00 AM', color: 'purple' },
    { id: 4, type: 'sla', icon: AlertCircle, title: 'SLA Breach Risk', subtitle: 'Ticket #2320 "Login issue"', time: '10:45 AM', color: 'red' },
    { id: 5, type: 'kb', icon: BookOpenCheck, title: 'Knowledge Base', subtitle: 'New article published "Login Troubleshooting"', time: '10:30 AM', color: 'teal' },
    { id: 6, type: 'feedback', icon: Star, title: 'Customer Feedback', subtitle: '"Great support response, thanks Sarah!"', time: '10:30 AM', color: 'yellow' }
  ];

  return (
    <div className="bg-gray-100 p-2 rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className='header flex items-center justify-between py-2'>
        <h3 className="text-sm font-medium text-gray-900">Latest Updates</h3>
        <Bell className='h-4 w-4' />
      </div>
      <div className="bg-white rounded-md py-2 px-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <button
            onClick={() => setActiveTab('today')}
            className={`px-5 py-1 rounded-lg text-[10px] border-gray-200 border font-medium transition-colors ${activeTab === 'today' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
          >
            Today
          </button>
          <button
            onClick={() => setActiveTab('yesterday')}
            className={`px-5 py-1 rounded-lg text-[10px] border-gray-200 border font-medium transition-colors ${activeTab === 'yesterday' ? 'bg-gray-900 text-white border-2' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
          >
            Yesterday
          </button>
          <button
            onClick={() => setActiveTab('week')}
            className={`px-5 py-1 rounded-lg text-[10px] border-gray-200 border font-medium transition-colors ${activeTab === 'week' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
          >
            This week
          </button>
        </div>

        <div className="px-1">
          <div className="mb-3">
            <div className="relative">
              <Search className="absolute left-1 top-[7px] w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search activities"
                className="w-full pl-6 pr-3 py-1 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <p className="text-xs font-semibold text-gray-500 md:mb-3">8 new activities today</p>
          <div className="border-t border-gray-50 h-full overflow-y-auto">
            {activities.map(activity => (
              <div key={activity.id} className="flex py-2 mt-2 items-start gap-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${activity.color === 'blue' ? 'text-blue-600 border' :
                  activity.color === 'green' ? ' text-green-600 border' :
                    activity.color === 'purple' ? 'text-purple-600 border' :
                      activity.color === 'red' ? 'text-red-600 border' :
                        activity.color === 'teal' ? 'text-teal-600 border' :
                          activity.color === 'orange' ? 'text-orange-600 border' :
                            activity.color === 'black' ? 'text-black border' :
                              'text-yellow-600 border'
                  }`}>
                  <activity.icon className="w-2.5 h-2.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-medium text-gray-900">{activity.title}</p>
                  <p className="text-[8px] text-gray-500 truncate">{activity.subtitle}</p>
                </div>
                <span className="text-[8px] text-gray-400 whitespace-nowrap">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

export default ActivityFeed;


