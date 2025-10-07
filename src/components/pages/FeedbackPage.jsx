import React from 'react';
import PageLayout from '../layout/PageLayout';

const FeedbackPage = () => {
  return (
    <PageLayout title="Feedback">
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Feedback page content goes here.</p>
        {/* Add your feedback-specific content */}
      </div>
    </PageLayout>
  );
};

export default FeedbackPage;
