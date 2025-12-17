// src/components/branch_admin/CreateInspection.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createNewInspection } from '../../services/inspectionService';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { INSPECTION_STATUS } from '../../utils/constants';

const CreateInspection = () => {
  const [formData, setFormData] = useState({
    project: '',
    client_name: '',
    industry_name: '',
    phone_number: '',
    assigned_inspector: '',
    branch_name: '',
    status: INSPECTION_STATUS.PENDING
  });
  const [inspectors, setInspectors] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();

  React.useEffect(() => {
    // Set branch name from current user
    setFormData(prev => ({ ...prev, branch_name: user?.branch_name || '' }));
    
    // Fetch inspectors for this branch
    fetchInspectors();
  }, [user]);

  const fetchInspectors = async () => {
    try {
      // This would be an API call to get inspectors for the branch
      // For now, using mock data
      const mockInspectors = [
        { id: 1, user_name: 'Inspector One', email: 'inspector1@example.com' },
        { id: 2, user_name: 'Inspector Two', email: 'inspector2@example.com' },
      ];
      setInspectors(mockInspectors);
    } catch (error) {
      showError('Failed to fetch inspectors');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createNewInspection(formData);
      showSuccess('Inspection created successfully');
      navigate('/branch-admin/inspections');
    } catch (error) {
      showError('Failed to create inspection');
      console.error('Error creating inspection:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-6 sm:px-0 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Create New Inspection</h1>
        <p className="mt-1 text-sm text-gray-600">
          Fill in the details to create a new inspection assignment
        </p>
      </div>

      <div className="bg-white shadow sm:rounded-lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="px-4 py-5 sm:p-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="project" className="block text-sm font-medium text-gray-700">
                  Project Name
                </label>
                <input
                  type="text"
                  name="project"
                  id="project"
                  required
                  value={formData.project}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="client_name" className="block text-sm font-medium text-gray-700">
                  Client Name
                </label>
                <input
                  type="text"
                  name="client_name"
                  id="client_name"
                  required
                  value={formData.client_name}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="industry_name" className="block text-sm font-medium text-gray-700">
                  Industry Name
                </label>
                <input
                  type="text"
                  name="industry_name"
                  id="industry_name"
                  required
                  value={formData.industry_name}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="phone_number" className="block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone_number"
                  id="phone_number"
                  required
                  value={formData.phone_number}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="assigned_inspector" className="block text-sm font-medium text-gray-700">
                  Assign Inspector
                </label>
                <select
                  name="assigned_inspector"
                  id="assigned_inspector"
                  required
                  value={formData.assigned_inspector}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm"
                >
                  <option value="">Select an inspector</option>
                  {inspectors.map(inspector => (
                    <option key={inspector.id} value={inspector.id}>
                      {inspector.user_name} - {inspector.email}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="branch_name" className="block text-sm font-medium text-gray-700">
                  Branch Name
                </label>
                <input
                  type="text"
                  name="branch_name"
                  id="branch_name"
                  required
                  value={formData.branch_name}
                  onChange={handleChange}
                  readOnly
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-gray-100 sm:text-sm"
                />
              </div>
            </div>
          </div>

          <div className="px-4 py-3 bg-gray-50 text-right sm:px-6">
            <button
              type="button"
              onClick={() => navigate('/branch-admin/inspections')}
              className="inline-flex justify-center py-2 px-4 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create Inspection'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateInspection;