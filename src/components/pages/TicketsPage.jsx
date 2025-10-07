import React from 'react';
import PageLayout from '../layout/PageLayout';

const TicketsPage = () => {
  return (
    <PageLayout title="Tickets">
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Tickets management page content goes here.</p>
        {/* Add your tickets-specific content */}
      </div>
    </PageLayout>
  );
};

export default TicketsPage;
