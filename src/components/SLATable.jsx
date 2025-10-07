import React from 'react';
import { BarChart3, Search, Filter, MoreVertical, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const SLATable = () => {
  const tickets = [
    { id: '2319', subject: 'Payment failed on invoice', priority: 'High', assignee: 'John Doe', status: 'In Review', created: '2025-08-18', sla: '2h left', priorityColor: 'red' },
    { id: '2320', subject: 'Login issue', priority: 'Medium', assignee: 'Sarah Lee', status: 'Delivered', created: '2025-08-19', sla: '1h left', priorityColor: 'orange' },
    { id: '2321', subject: 'Feature request export', priority: 'Low', assignee: 'John Doe', status: 'In Progress', created: '2025-08-19', sla: '1d left', priorityColor: 'gray' },
    { id: '2322', subject: 'Contract renewal issue', priority: 'Medium', assignee: 'Michael Wong', status: 'In Progress', created: '2025-08-20', sla: '9h left', priorityColor: 'orange' }
  ];

  return (
    <div className="bg-gray-100 p-2 rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="">
        <div className="flex flex-row sm:items-center pb-2 justify-between gap-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-gray-500" />
            <h3 className="text-sm font-medium text-gray-900">SLA Monitoring</h3>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Ticket" 
                className="pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto bg-white rounded-lg p-2">
        <table className="w-full">
          <thead className="border-b bg-gray-100 rounded-lg border-gray-200">
            <tr>
              <th className="px-3 md:px-6 py-1.5 text-left text-[10px] md:text-[10px] font-medium text-gray-500 whitespace-nowrap">Ticket ID</th>
              <th className="px-3 md:px-6 py-1.5 text-left text-[10px] md:text-[10px] font-medium text-gray-500 whitespace-nowrap">Subject</th>
              <th className="px-3 md:px-6 py-1.5 text-left text-[10px] md:text-[10px] font-medium text-gray-500 whitespace-nowrap">Priority</th>
              <th className="px-3 md:px-6 py-1.5 text-left text-[10px] md:text-[10px] font-medium text-gray-500 whitespace-nowrap hidden sm:table-cell">Assigned To</th>
              <th className="px-3 md:px-6 py-1.5 text-left text-[10px] md:text-[10px] font-medium text-gray-500 whitespace-nowrap">Status</th>
              <th className="px-3 md:px-6 py-1.5 text-left text-[10px] md:text-[10px] font-medium text-gray-500 whitespace-nowrap hidden md:table-cell">Created Date</th>
              <th className="px-3 md:px-6 py-1.5 text-left text-[10px] md:text-[10px] font-medium text-gray-500 whitespace-nowrap">SLA Due</th>
              <th className="px-6 py-1.5"> <MoreVertical /> </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {tickets.map(ticket => (
              <tr key={ticket.id} className="hover:bg-gray-50">
                <td className="px-3 md:px-6 py-1.5">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border-gray-300" />
                    <span className="text-[10px] font-medium text-gray-900">#{ticket.id}</span>
                  </div>
                </td>
                <td className="px-3 md:px-6 py-1.5 text-[10px] text-gray-900">{ticket.subject}</td>
                <td className="px-3 md:px-6 py-1.5">
                  <div className="flex items-center gap-1">
                    <div className={`w-2 h-2 rounded-full ${
                      ticket.priorityColor === 'red' ? 'bg-red-500' : 
                      ticket.priorityColor === 'orange' ? 'bg-orange-500' : 'bg-gray-400'
                    }`}></div>
                    <span className="text-[10px] text-gray-700">{ticket.priority}</span>
                  </div>
                </td>
                <td className="px-3 md:px-6 py-1.5 hidden sm:table-cell">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-[10px] font-semibold">
                      {ticket.assignee.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-[10px] whitespace-nowrap text-gray-700">{ticket.assignee}</span>
                  </div>
                </td>
                <td className="px-3 md:px-6 whitespace-nowrap py-1.5">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium ${
                    ticket.status === 'Delivered' ? 'bg-green-50 text-green-700' :
                    ticket.status === 'In Progress' ? 'bg-orange-50 text-orange-700' :
                    'bg-blue-50 text-blue-700'
                  }`}>
                    {ticket.status === 'Delivered' && <CheckCircle className="w-4 h-3" />}
                    {ticket.status === 'In Progress' && <Clock className="w-4 h-3" />}
                    {ticket.status === 'In Review' && <AlertCircle className="w-4 h-3" />}
                    {ticket.status}
                  </span>
                </td>
                <td className="px-3 md:px-6 py-1.5 text-[10px] text-gray-700 hidden md:table-cell">{ticket.created}</td>
                <td className="px-3 md:px-6 py-1.5 text-[10px] font-medium text-gray-900">{ticket.sla}</td>
                <td className="px-3 md:px-6 py-1.5">
                  <button className="p-1 text-gray-400 hover:text-gray-600">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SLATable;


