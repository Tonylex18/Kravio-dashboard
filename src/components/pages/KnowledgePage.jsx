import React from 'react';
import PageLayout from '../layout/PageLayout';

const KnowledgePage = () => {
  return (
    <PageLayout title="Knowledge Base">
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Knowledge base management page content goes here.</p>
        {/* Add your knowledge base-specific content */}
      </div>
    </PageLayout>
  );
};

export default KnowledgePage;
