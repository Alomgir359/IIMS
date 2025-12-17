// src/components/common/InspectionCard.js
import React from 'react';

const InspectionCard = ({ inspection, showStartButton = false, onStart }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'approved': return 'bg-emerald-100 text-emerald-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'Pending';
      case 'in_progress': return 'In Progress';
      case 'completed': return 'Completed';
      case 'approved': return 'Approved';
      case 'rejected': return 'Rejected';
      default: return status;
    }
  };

  console.log('📄 InspectionCard Data:', inspection);

  return (
    <div className="px-4 py-4 sm:px-6 hover:bg-gray-50">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">I</span>
            </div>
          </div>
          <div className="ml-4">
            <div className="flex items-center">
              <h4 className="text-lg font-semibold text-gray-900">
                {inspection.project || 'No Project Name'}
              </h4>
              <span className={`ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(inspection.status)}`}>
                {getStatusText(inspection.status)}
              </span>
            </div>
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-gray-600">
              <div className="flex items-center">
                <span className="font-medium">Client:</span>
                <span className="ml-2">{inspection.client_name || 'N/A'}</span>
              </div>
              <div className="flex items-center">
                <span className="font-medium">Industry:</span>
                <span className="ml-2">{inspection.industry_name || 'N/A'}</span>
              </div>
              <div className="flex items-center">
                <span className="font-medium">Phone:</span>
                <span className="ml-2">{inspection.phone_number || 'N/A'}</span>
              </div>
            </div>
            <div className="mt-1 text-xs text-gray-500">
              ID: {inspection.id} | Inspector ID: {inspection.assigned_inspector}
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-end space-y-2">
          <div className="text-right text-sm text-gray-500">
            <div>Created: {new Date(inspection.created_at).toLocaleDateString()}</div>
          </div>
          
          {showStartButton && (
            <button
              onClick={onStart}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Start Inspection
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default InspectionCard;