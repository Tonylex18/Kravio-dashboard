import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { TrendingUp, ChevronDown } from 'lucide-react';

const TicketChart = () => {
  const data = [
    { day: 'Sun', tickets: 320 },
    { day: 'Mon', tickets: 450 },
    { day: 'Tue', tickets: 684 },
    { day: 'Wed', tickets: 520 },
    { day: 'Thu', tickets: 580 },
    { day: 'Fri', tickets: 420 },
    { day: 'Sat', tickets: 350 }
  ];

  return (
    <div className="bg-gray-100 rounded-2xl p-4 border border-gray-200 shadow-sm">
      <div className='header'>
        <div className="flex items-center justify-between w-full mb-1 md:mb-2">
          <div className='flex items-center gap-2'>
            <TrendingUp className="w-4 h-4 text-gray-500" />
            <h3 className="text-sm font-medium text-gray-600">Ticket Volume Trend</h3>
          </div>

          <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50">
            Last week
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="bg-white p-4 rounded-xl">
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-md md:text-xl font-bold text-gray-900">4,790</span>
          <span className="text-xs md:text-sm font-medium text-green-600">+8% vs last week</span>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data}>
            <XAxis dataKey="day" axisLine={false} tickLine={false} className="text-xs text-gray-500" />
            <YAxis axisLine={false} tickLine={false} className="text-xs text-gray-500" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                borderRadius: '8px',
                padding: '8px 8px'
              }}
              labelStyle={{ color: '#fff', marginBottom: '4px' }}
              itemStyle={{ color: '#fff' }}
            />
            <Bar dataKey="tickets" fill="#eeeeee" barSize={30} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TicketChart;


