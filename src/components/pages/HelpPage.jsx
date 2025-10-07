import React from 'react';
import PageLayout from '../layout/PageLayout';

const HelpPage = () => {
  return (
    <PageLayout title="Help & Support">
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Help and support page content goes here.</p>
        {/* Add your help-specific content */}
      </div>
    </PageLayout>
  );
};

export default HelpPage;
