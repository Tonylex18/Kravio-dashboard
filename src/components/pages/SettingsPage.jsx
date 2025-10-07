import React from 'react';
import PageLayout from '../layout/PageLayout';

const SettingsPage = () => {
  return (
    <PageLayout title="Settings">
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Settings page content goes here.</p>
        {/* Add your settings-specific content */}
      </div>
    </PageLayout>
  );
};

export default SettingsPage;
