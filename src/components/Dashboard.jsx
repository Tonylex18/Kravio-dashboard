import React, { useState } from 'react';
import { Ticket, TrendingUp, BarChart3, ChevronDown, Bell, Settings, Clock } from 'lucide-react';
import Sidebar from './Sidebar';
import StatCard from './StatCard';
import TicketChart from './TicketChart';
import SLATable from './SLATable';
import ActivityFeed from './ActivityFeed';

const Dashboard = () => {
  const [activeItem, setActiveItem] = useState('overview');

  const sparklineData = [
    { value: 3200 }, { value: 3400 }, { value: 3100 }, { value: 3600 }, { value: 3484 }
  ];

  const sparklineData2 = [
    { value: 450 }, { value: 470 }, { value: 460 }, { value: 480 }, { value: 486 }
  ];

  const sparklineData3 = [
    { value: 94 }, { value: 93 }, { value: 95 }, { value: 93 }, { value: 92 }
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar activeItem={activeItem} setActiveItem={setActiveItem} />

      <div className="flex-1 overflow-y-auto">
        <div className="p-4 md:p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 md:mb-8">
            <div>
              <h1 className="text-md md:text-3xl font-bold text-gray-900 mb-1 md:mb-2">
                Hello, Samantha Walker 👋
              </h1>
              <p className="text-gray-600 text-[10px] md:text-base">Here are the latest insights from your customer interactions.</p>
            </div>
            <div className="flex items-center gap-2 md:gap-3">
              <button className="flex items-center gap-2 px-3 md:px-4 py-2 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-white">
                <Clock className="w-4 h-4" />
                Last week
                <ChevronDown className="w-4 h-4" />
              </button>
              <button className="p-2 text-gray-600 hover:bg-white rounded-lg border border-gray-200">
                <Bell className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-600 hover:bg-white rounded-lg border border-gray-200">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
            <div className="md:col-span-8 space-y-4 md:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                <StatCard
                  title="Current Tickets"
                  value="3,484"
                  change="+21%"
                  changeType="positive"
                  data={sparklineData}
                  icon={Ticket}
                />
                <StatCard
                  title="Daily Avg. Resolution"
                  value="486"
                  change="+2%"
                  changeType="positive"
                  data={sparklineData2}
                  icon={TrendingUp}
                />
                <StatCard
                  title="SLA Compliance Rate"
                  value="92%"
                  change="-1.3%"
                  changeType="negative"
                  data={sparklineData3}
                  icon={BarChart3}
                />
              </div>

              <TicketChart />

            </div>
            <div className='md:col-span-4'>

            <ActivityFeed />
            </div>

            <div className="md:col-span-12">
              <SLATable />
            </div>


          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;