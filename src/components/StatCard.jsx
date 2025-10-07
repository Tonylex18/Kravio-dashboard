import React from 'react';
import { ResponsiveContainer, LineChart, Line } from 'recharts';

const StatCard = ({ title, value, change, changeType, data, icon: Icon }) => {
  return (
    <div className="bg-gray-100 rounded-lg p-2 border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <p className="text-[10px] text-gray-500 font-medium">{title}</p>
        <Icon className="w-5 h-5 text-gray-400" />
      </div>

      <div className="flex items-end justify-between p-2 rounded-lg bg-white">
        <div className="flex items-start flex-col gap-2">
          <h3 className="text-md font-bold text-gray-900">{value}</h3>
          <div className={`flex items-center gap-1 text-[10px] ${changeType === 'positive' ? 'text-green-600' : changeType === 'negative' ? 'text-red-600' : 'text-gray-600'}`}>
            <span className="font-semibold text-[8px]">{change}</span>
            <span className="text-gray-500 font-normal text-[8px]">vs last week</span>
          </div>
        </div>

        <div className="w-18 h-3">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <Line
                type="monotone"
                dataKey="value"
                stroke={changeType === 'positive' ? '#10b981' : changeType === 'negative' ? '#ef4444' : '#6b7280'}
                strokeWidth={2}
                dot={false}
                fill={changeType === 'positive' ? '#10b98120' : changeType === 'negative' ? '#ef444420' : '#6b728020'}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default StatCard;


