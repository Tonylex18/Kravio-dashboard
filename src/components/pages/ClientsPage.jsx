import React from 'react';
import PageLayout from '../layout/PageLayout';

const ClientsPage = () => {
  return (
    <PageLayout title="Clients">
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Client management page content goes here.</p>
        {/* Add your clients-specific content */}
      </div>
    </PageLayout>
  );
};

export default ClientsPage;
