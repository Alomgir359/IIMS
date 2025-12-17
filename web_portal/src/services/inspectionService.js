

// // src/services/inspectionService.js
// import api from './api';

// const API_BASE_URL = 'http://localhost:8000/api';

// // Get NEW inspections (assigned inspections) - CORRECTED
// export const getNewInspections = async () => {
//   try {
//     console.log('🔄 Fetching NEW inspections from API...');
//     const response = await api.get('/new-inspections/list/');
//     console.log('✅ New inspections loaded:', response.data);
//     console.log('📊 Total new inspections:', response.data.length);
    
//     // Debug: Show first inspection details
//     if (response.data.length > 0) {
//       console.log('🔍 Sample inspection:', {
//         id: response.data[0].id,
//         project: response.data[0].project,
//         assigned_inspector: response.data[0].assigned_inspector,
//         status: response.data[0].status,
//         client_name: response.data[0].client_name
//       });
//     }
    
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching new inspections:', error);
//     console.error('Error details:', error.response?.data);
//     return [];
//   }
// };

// // Get inspection statistics for dashboard
// export const getInspectionStats = async () => {
//   try {
//     const response = await api.get('/inspections/stats/');
//     console.log('📊 Stats API Response:', response.data);
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching inspection stats:', error);
//     return {
//       total: 0,
//       pending: 0,
//       in_progress: 0,
//       completed: 0,
//       approved: 0,
//       rejected: 0,
//     };
//   }
// };

// export const getBranchInspectionStats = async (branchName) => {
//   try {
//     const response = await api.get('/branch/inspection-stats/', {
//       params: { branch_name: branchName }
//     });
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching branch stats:', error);
//     return {
//       total: 0,
//       pending: 0,
//       in_progress: 0,
//       completed: 0,
//       approved: 0,
//       rejected: 0,
//     };
//   }
// };

// export const getInspectorStats = async () => {
//   try {
//     const response = await api.get('/inspections/stats/');
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching inspector stats:', error);
//     return {
//       total: 0,
//       pending: 0,
//       in_progress: 0,
//       completed: 0,
//       approved: 0,
//       rejected: 0,
//     };
//   }
// };

// // Get all inspections (existing inspections)
// export const getAllInspections = async (filters = {}) => {
//   try {
//     const response = await api.get('/inspections/', { params: filters });
//     console.log('📋 All inspections loaded:', response.data.length);
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching all inspections:', error);
//     return [];
//   }
// };

// // Create new inspection
// export const createNewInspection = async (inspectionData) => {
//   try {
//     console.log('📤 Creating new inspection:', inspectionData);
//     const response = await api.post('/new-inspections/create/', inspectionData);
//     console.log('✅ Inspection created successfully:', response.data);
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error creating inspection:', error);
//     throw error;
//   }
// };

// // Get inspection by ID
// export const getInspectionById = async (id) => {
//   try {
//     console.log('🔄 Fetching inspection:', id);
//     const response = await api.get(`/inspections/${id}/`);
//     console.log('✅ Inspection loaded:', response.data);
//     return response.data;
//   } catch (error) {
//     console.error(`❌ Error fetching inspection ${id}:`, error);
//     throw error;
//   }
// };

// // Update inspection (complete data)
// export const updateInspection = async (id, data) => {
//   try {
//     console.log('🔄 Updating inspection:', id);
//     console.log('📝 Update data:', data);
    
//     const response = await api.patch(`/inspections/${id}/`, data);
//     console.log('✅ Inspection updated successfully:', response.data);
//     return response.data;
//   } catch (error) {
//     console.error(`❌ Error updating inspection ${id}:`, error);
//     throw error;
//   }
// };

// // Update only inspection status
// export const updateInspectionStatus = async (id, status) => {
//   try {
//     console.log('📝 Updating inspection status:', id, status);
//     const response = await api.patch(`/inspections/${id}/`, { status });
//     console.log('✅ Status updated successfully:', response.data);
//     return response.data;
//   } catch (error) {
//     console.error(`❌ Error updating status for inspection ${id}:`, error);
//     throw error;
//   }
// };

// // Delete inspection
// export const deleteInspection = async (id) => {
//   try {
//     console.log('🗑️ Deleting inspection:', id);
//     const response = await api.delete(`/inspections/${id}/`);
//     console.log('✅ Inspection deleted successfully');
//     return response.data;
//   } catch (error) {
//     console.error(`❌ Error deleting inspection ${id}:`, error);
//     throw error;
//   }
// };

// // Get inspections by status
// export const getInspectionsByStatus = async (status) => {
//   try {
//     console.log('📋 Fetching inspections with status:', status);
//     const response = await api.get('/inspections/', { 
//       params: { status } 
//     });
//     console.log(`✅ Loaded ${response.data.length} inspections with status: ${status}`);
//     return response.data;
//   } catch (error) {
//     console.error(`❌ Error fetching inspections with status ${status}:`, error);
//     return [];
//   }
// };

// // Search inspections
// export const searchInspections = async (query) => {
//   try {
//     console.log('🔍 Searching inspections:', query);
//     const response = await api.get('/inspections/', {
//       params: { search: query }
//     });
//     console.log(`✅ Search found ${response.data.length} inspections`);
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error searching inspections:', error);
//     return [];
//   }
// };

// // Get inspections by client name
// export const getInspectionsByClient = async (clientName) => {
//   try {
//     console.log('👤 Fetching inspections for client:', clientName);
//     const response = await api.get('/inspections/', {
//       params: { client_name: clientName }
//     });
//     console.log(`✅ Loaded ${response.data.length} inspections for client: ${clientName}`);
//     return response.data;
//   } catch (error) {
//     console.error(`❌ Error fetching inspections for client ${clientName}:`, error);
//     return [];
//   }
// };

// // Get recent inspections
// export const getRecentInspections = async (limit = 10) => {
//   try {
//     console.log('🕒 Fetching recent inspections, limit:', limit);
//     const response = await api.get('/inspections/', {
//       params: { limit, ordering: '-created_at' }
//     });
//     console.log(`✅ Loaded ${response.data.length} recent inspections`);
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching recent inspections:', error);
//     return [];
//   }
// };

// // Bulk update inspection status
// export const bulkUpdateInspectionStatus = async (inspectionIds, status) => {
//   try {
//     console.log('📝 Bulk updating inspections:', inspectionIds, 'to status:', status);
//     const response = await api.post('/inspections/bulk_update_status/', {
//       inspection_ids: inspectionIds,
//       status
//     });
//     console.log('✅ Bulk status update successful');
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error in bulk status update:', error);
//     throw error;
//   }
// };

// // Get inspection analytics
// export const getInspectionAnalytics = async () => {
//   try {
//     console.log('📈 Fetching inspection analytics');
//     const response = await api.get('/inspections/stats/');
//     console.log('✅ Analytics data loaded:', response.data);
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching analytics:', error);
//     return {};
//   }
// };

// // Upload documents for inspection
// export const uploadInspectionDocuments = async (inspectionId, documents) => {
//   try {
//     console.log('📎 Uploading documents for inspection:', inspectionId);
    
//     const formData = new FormData();
//     documents.forEach((file, index) => {
//       formData.append('documents', file);
//     });

//     const response = await api.post(`/inspections/${inspectionId}/upload_documents/`, formData, {
//       headers: {
//         'Content-Type': 'multipart/form-data',
//       },
//     });
    
//     console.log('✅ Documents uploaded successfully');
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error uploading documents:', error);
//     throw error;
//   }
// };

// // Get user profile
// export const getUserProfile = async () => {
//   try {
//     console.log('👤 Fetching user profile');
//     const response = await api.get('/users/me/');
//     console.log('✅ User profile loaded:', response.data);
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching user profile:', error);
//     throw error;
//   }
// };

// // Get current user information
// export const getCurrentUser = async () => {
//   try {
//     console.log('👤 Fetching current user information');
//     const response = await api.get('/current-user/');
//     console.log('✅ Current user loaded:', response.data);
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching current user:', error);
//     throw error;
//   }
// };

// // Refresh token
// export const refreshToken = async () => {
//   try {
//     console.log('🔄 Refreshing token');
//     const refreshToken = localStorage.getItem('refresh');
    
//     if (!refreshToken) {
//       throw new Error('No refresh token found');
//     }

//     const response = await api.post('/token/refresh/', {
//       refresh: refreshToken
//     });
    
//     const newAccessToken = response.data.access;
//     localStorage.setItem('access', newAccessToken);
    
//     console.log('✅ Token refreshed successfully');
//     return newAccessToken;
//   } catch (error) {
//     console.error('❌ Error refreshing token:', error);
//     throw error;
//   }
// };

// // Check authentication
// export const isAuthenticated = async () => {
//   try {
//     const token = localStorage.getItem('access');
//     if (!token) return false;

//     // Verify token by making a simple API call
//     await api.get('/users/me/');
//     return true;
//   } catch (error) {
//     console.error('❌ Authentication check failed:', error);
//     return false;
//   }
// };

// // Logout
// export const logout = () => {
//   try {
//     localStorage.removeItem('access');
//     localStorage.removeItem('refresh');
//     localStorage.removeItem('branch_name');
//     localStorage.removeItem('user_role');
//     console.log('✅ User logged out successfully');
//   } catch (error) {
//     console.error('❌ Error during logout:', error);
//   }
// };

// // Get branch name
// export const getBranchName = () => {
//   return localStorage.getItem('branch_name');
// };

// // Save branch name
// export const saveBranchName = (branchName) => {
//   localStorage.setItem('branch_name', branchName);
//   console.log('✅ Branch name saved:', branchName);
// };

// // Validate inspection data
// export const validateInspectionData = (data) => {
//   try {
//     // Check required fields
//     if (!data.client_name || data.client_name.toString().trim() === '') {
//       console.log('❌ Validation failed: Client name is required');
//       return false;
//     }

//     if (!data.industry_name || data.industry_name.toString().trim() === '') {
//       console.log('❌ Validation failed: Industry name is required');
//       return false;
//     }

//     if (!data.branch_name || data.branch_name.toString().trim() === '') {
//       console.log('❌ Validation failed: Branch name is required');
//       return false;
//     }

//     // Check if location data exists
//     if (!data.location_points || data.total_location_points === 0) {
//       console.log('⚠️ Warning: No location data captured');
//     }

//     // Check if photos exist
//     if (!data.site_photos || data.site_photos.length === 0) {
//       console.log('⚠️ Warning: No photos uploaded');
//     }

//     console.log('✅ Inspection data validation passed');
//     return true;
//   } catch (error) {
//     console.log('❌ Error validating inspection data:', error);
//     return false;
//   }
// };

// // Export inspection data
// export const exportInspectionData = async (inspectionId, format = 'pdf') => {
//   try {
//     console.log(`📤 Exporting inspection ${inspectionId} as ${format}`);
//     const response = await api.get(`/inspections/${inspectionId}/export/`, {
//       params: { format },
//       responseType: 'blob'
//     });
//     console.log('✅ Inspection data exported successfully');
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error exporting inspection data:', error);
//     throw error;
//   }
// };

// // Get inspection timeline
// export const getInspectionTimeline = async (inspectionId) => {
//   try {
//     console.log('📅 Fetching inspection timeline:', inspectionId);
//     const response = await api.get(`/inspections/${inspectionId}/timeline/`);
//     console.log(`✅ Timeline loaded with ${response.data.length} events`);
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching inspection timeline:', error);
//     return [];
//   }
// };

// // Get inspection summary
// export const getInspectionSummary = async (inspectionId) => {
//   try {
//     console.log('📄 Fetching inspection summary:', inspectionId);
//     const response = await api.get(`/inspections/${inspectionId}/summary/`);
//     console.log('✅ Inspection summary loaded');
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching inspection summary:', error);
//     return null;
//   }
// };

// // Download inspection report
// export const downloadInspectionReport = async (inspectionId) => {
//   try {
//     console.log('📥 Downloading inspection report:', inspectionId);
//     const response = await api.get(`/inspections/${inspectionId}/report/`, {
//       responseType: 'blob'
//     });
//     console.log('✅ Inspection report downloaded');
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error downloading inspection report:', error);
//     throw error;
//   }
// };

// // Get inspection comments
// export const getInspectionComments = async (inspectionId) => {
//   try {
//     console.log('💬 Fetching inspection comments:', inspectionId);
//     const response = await api.get(`/inspections/${inspectionId}/comments/`);
//     console.log(`✅ Loaded ${response.data.length} comments`);
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching inspection comments:', error);
//     return [];
//   }
// };

// // Add inspection comment
// export const addInspectionComment = async (inspectionId, comment) => {
//   try {
//     console.log('➕ Adding inspection comment:', inspectionId);
//     const response = await api.post(`/inspections/${inspectionId}/comments/`, {
//       comment
//     });
//     console.log('✅ Comment added successfully');
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error adding inspection comment:', error);
//     throw error;
//   }
// };

// // Get inspection history
// export const getInspectionHistory = async (inspectionId) => {
//   try {
//     console.log('📖 Fetching inspection history:', inspectionId);
//     const response = await api.get(`/inspections/${inspectionId}/history/`);
//     console.log(`✅ Loaded ${response.data.length} history entries`);
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching inspection history:', error);
//     return [];
//   }
// };

// // Duplicate inspection
// export const duplicateInspection = async (inspectionId) => {
//   try {
//     console.log('📋 Duplicating inspection:', inspectionId);
//     const response = await api.post(`/inspections/${inspectionId}/duplicate/`);
//     console.log('✅ Inspection duplicated successfully');
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error duplicating inspection:', error);
//     throw error;
//   }
// };

// // Get inspection templates
// export const getInspectionTemplates = async () => {
//   try {
//     console.log('📝 Fetching inspection templates');
//     const response = await api.get('/inspection-templates/');
//     console.log(`✅ Loaded ${response.data.length} templates`);
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching inspection templates:', error);
//     return [];
//   }
// };

// // Create inspection from template
// export const createInspectionFromTemplate = async (templateId, inspectionData) => {
//   try {
//     console.log('🎨 Creating inspection from template:', templateId);
//     const response = await api.post(`/inspection-templates/${templateId}/create-inspection/`, inspectionData);
//     console.log('✅ Inspection created from template');
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error creating inspection from template:', error);
//     throw error;
//   }
// };

// // Get dashboard overview
// export const getDashboardOverview = async () => {
//   try {
//     console.log('📊 Fetching dashboard overview');
//     const response = await api.get('/dashboard/overview/');
//     console.log('✅ Dashboard overview loaded');
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching dashboard overview:', error);
//     return {};
//   }
// };

// // Get notifications
// export const getNotifications = async () => {
//   try {
//     console.log('🔔 Fetching notifications');
//     const response = await api.get('/notifications/');
//     console.log(`✅ Loaded ${response.data.length} notifications`);
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching notifications:', error);
//     return [];
//   }
// };

// // Mark notification as read
// export const markNotificationAsRead = async (notificationId) => {
//   try {
//     console.log('📭 Marking notification as read:', notificationId);
//     const response = await api.patch(`/notifications/${notificationId}/mark-read/`);
//     console.log('✅ Notification marked as read');
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error marking notification as read:', error);
//     throw error;
//   }
// };

// // Get inspection progress
// export const getInspectionProgress = async (inspectionId) => {
//   try {
//     console.log('📈 Fetching inspection progress:', inspectionId);
//     const response = await api.get(`/inspections/${inspectionId}/progress/`);
//     console.log('✅ Inspection progress loaded');
//     return response.data;
//   } catch (error) {
//     console.error('❌ Error fetching inspection progress:', error);
//     return {};
//   }
// };

// export default {
//   getNewInspections,
//   getInspectionStats,
//   getBranchInspectionStats,
//   getInspectorStats,
//   getAllInspections,
//   createNewInspection,
//   getInspectionById,
//   updateInspection,
//   updateInspectionStatus,
//   deleteInspection,
//   getInspectionsByStatus,
//   searchInspections,
//   getInspectionsByClient,
//   getRecentInspections,
//   bulkUpdateInspectionStatus,
//   getInspectionAnalytics,
//   uploadInspectionDocuments,
//   getUserProfile,
//   getCurrentUser,
//   refreshToken,
//   isAuthenticated,
//   logout,
//   getBranchName,
//   saveBranchName,
//   validateInspectionData,
//   exportInspectionData,
//   getInspectionTimeline,
//   getInspectionSummary,
//   downloadInspectionReport,
//   getInspectionComments,
//   addInspectionComment,
//   getInspectionHistory,
//   duplicateInspection,
//   getInspectionTemplates,
//   createInspectionFromTemplate,
//   getDashboardOverview,
//   getNotifications,
//   markNotificationAsRead,
//   getInspectionProgress
// };


// src/services/inspectionService.js
import api from './api';

// Get inspection statistics for dashboard
export const getInspectionStats = async () => {
  try {
    const response = await api.get('/api/inspections/stats/');
    console.log('📊 Stats API Response:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching inspection stats:', error);
    return {
      all: 0,
      pending: 0,
      approved: 0,
      rejected: 0,
    };
  }
};

// Get inspections by status
export const getInspectionsByStatus = async (status) => {
  try {
    console.log('📋 Fetching inspections with status:', status);
    const url = status === 'all' 
      ? '/api/inspections/'
      : `/api/inspections/?status=${status}`;
    
    const response = await api.get(url);
    console.log(`✅ Loaded ${response.data.length} inspections with status: ${status}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Error fetching inspections with status ${status}:`, error);
    return [];
  }
};

// Get inspection by ID
export const getInspectionById = async (id) => {
  try {
    console.log('🔄 Fetching inspection:', id);
    const response = await api.get(`/api/inspections/${id}/`);
    console.log('✅ Inspection loaded:', response.data);
    return response.data;
  } catch (error) {
    console.error(`❌ Error fetching inspection ${id}:`, error);
    throw error;
  }
};

// Update inspection status
export const updateInspectionStatus = async (id, status) => {
  try {
    console.log('📝 Updating inspection status:', id, status);
    const response = await api.patch(`/api/inspections/${id}/`, { status });
    console.log('✅ Status updated successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error(`❌ Error updating status for inspection ${id}:`, error);
    throw error;
  }
};

// Get NEW inspections (assigned inspections) - CORRECTED
export const getNewInspections = async () => {
  try {
    console.log('🔄 Fetching NEW inspections from API...');
    const response = await api.get('/new-inspections/list/');
    console.log('✅ New inspections loaded:', response.data);
    console.log('📊 Total new inspections:', response.data.length);
    
    // Debug: Show first inspection details
    if (response.data.length > 0) {
      console.log('🔍 Sample inspection:', {
        id: response.data[0].id,
        project: response.data[0].project,
        assigned_inspector: response.data[0].assigned_inspector,
        status: response.data[0].status,
        client_name: response.data[0].client_name
      });
    }
    
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching new inspections:', error);
    console.error('Error details:', error.response?.data);
    return [];
  }
};

export const getBranchInspectionStats = async (branchName) => {
  try {
    const response = await api.get('/branch/inspection-stats/', {
      params: { branch_name: branchName }
    });
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching branch stats:', error);
    return {
      total: 0,
      pending: 0,
      in_progress: 0,
      completed: 0,
      approved: 0,
      rejected: 0,
    };
  }
};

export const getInspectorStats = async () => {
  try {
    const response = await api.get('/inspections/stats/');
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching inspector stats:', error);
    return {
      total: 0,
      pending: 0,
      in_progress: 0,
      completed: 0,
      approved: 0,
      rejected: 0,
    };
  }
};

// Get all inspections (existing inspections)
export const getAllInspections = async (filters = {}) => {
  try {
    const response = await api.get('/inspections/', { params: filters });
    console.log('📋 All inspections loaded:', response.data.length);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching all inspections:', error);
    return [];
  }
};

// Create new inspection
export const createNewInspection = async (inspectionData) => {
  try {
    console.log('📤 Creating new inspection:', inspectionData);
    const response = await api.post('/new-inspections/create/', inspectionData);
    console.log('✅ Inspection created successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Error creating inspection:', error);
    throw error;
  }
};

// Update inspection (complete data)
export const updateInspection = async (id, data) => {
  try {
    console.log('🔄 Updating inspection:', id);
    console.log('📝 Update data:', data);
    
    const response = await api.patch(`/inspections/${id}/`, data);
    console.log('✅ Inspection updated successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error(`❌ Error updating inspection ${id}:`, error);
    throw error;
  }
};

// Delete inspection
export const deleteInspection = async (id) => {
  try {
    console.log('🗑️ Deleting inspection:', id);
    const response = await api.delete(`/inspections/${id}/`);
    console.log('✅ Inspection deleted successfully');
    return response.data;
  } catch (error) {
    console.error(`❌ Error deleting inspection ${id}:`, error);
    throw error;
  }
};

// Search inspections
export const searchInspections = async (query) => {
  try {
    console.log('🔍 Searching inspections:', query);
    const response = await api.get('/inspections/', {
      params: { search: query }
    });
    console.log(`✅ Search found ${response.data.length} inspections`);
    return response.data;
  } catch (error) {
    console.error('❌ Error searching inspections:', error);
    return [];
  }
};

// Get inspections by client name
export const getInspectionsByClient = async (clientName) => {
  try {
    console.log('👤 Fetching inspections for client:', clientName);
    const response = await api.get('/inspections/', {
      params: { client_name: clientName }
    });
    console.log(`✅ Loaded ${response.data.length} inspections for client: ${clientName}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Error fetching inspections for client ${clientName}:`, error);
    return [];
  }
};

// Get recent inspections
export const getRecentInspections = async (limit = 10) => {
  try {
    console.log('🕒 Fetching recent inspections, limit:', limit);
    const response = await api.get('/inspections/', {
      params: { limit, ordering: '-created_at' }
    });
    console.log(`✅ Loaded ${response.data.length} recent inspections`);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching recent inspections:', error);
    return [];
  }
};

// Bulk update inspection status
export const bulkUpdateInspectionStatus = async (inspectionIds, status) => {
  try {
    console.log('📝 Bulk updating inspections:', inspectionIds, 'to status:', status);
    const response = await api.post('/inspections/bulk_update_status/', {
      inspection_ids: inspectionIds,
      status
    });
    console.log('✅ Bulk status update successful');
    return response.data;
  } catch (error) {
    console.error('❌ Error in bulk status update:', error);
    throw error;
  }
};

// Get inspection analytics
export const getInspectionAnalytics = async () => {
  try {
    console.log('📈 Fetching inspection analytics');
    const response = await api.get('/inspections/stats/');
    console.log('✅ Analytics data loaded:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching analytics:', error);
    return {};
  }
};

// Upload documents for inspection
export const uploadInspectionDocuments = async (inspectionId, documents) => {
  try {
    console.log('📎 Uploading documents for inspection:', inspectionId);
    
    const formData = new FormData();
    documents.forEach((file, index) => {
      formData.append('documents', file);
    });

    const response = await api.post(`/inspections/${inspectionId}/upload_documents/`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    console.log('✅ Documents uploaded successfully');
    return response.data;
  } catch (error) {
    console.error('❌ Error uploading documents:', error);
    throw error;
  }
};

// Get user profile
export const getUserProfile = async () => {
  try {
    console.log('👤 Fetching user profile');
    const response = await api.get('/users/me/');
    console.log('✅ User profile loaded:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching user profile:', error);
    throw error;
  }
};

// Get current user information
export const getCurrentUser = async () => {
  try {
    console.log('👤 Fetching current user information');
    const response = await api.get('/current-user/');
    console.log('✅ Current user loaded:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching current user:', error);
    throw error;
  }
};

// Refresh token
export const refreshToken = async () => {
  try {
    console.log('🔄 Refreshing token');
    const refreshToken = localStorage.getItem('refresh');
    
    if (!refreshToken) {
      throw new Error('No refresh token found');
    }

    const response = await api.post('/token/refresh/', {
      refresh: refreshToken
    });
    
    const newAccessToken = response.data.access;
    localStorage.setItem('access', newAccessToken);
    
    console.log('✅ Token refreshed successfully');
    return newAccessToken;
  } catch (error) {
    console.error('❌ Error refreshing token:', error);
    throw error;
  }
};

// Check authentication
export const isAuthenticated = async () => {
  try {
    const token = localStorage.getItem('access');
    if (!token) return false;

    // Verify token by making a simple API call
    await api.get('/users/me/');
    return true;
  } catch (error) {
    console.error('❌ Authentication check failed:', error);
    return false;
  }
};

// Logout
export const logout = () => {
  try {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    localStorage.removeItem('branch_name');
    localStorage.removeItem('user_role');
    console.log('✅ User logged out successfully');
  } catch (error) {
    console.error('❌ Error during logout:', error);
  }
};

// Get branch name
export const getBranchName = () => {
  return localStorage.getItem('branch_name');
};

// Save branch name
export const saveBranchName = (branchName) => {
  localStorage.setItem('branch_name', branchName);
  console.log('✅ Branch name saved:', branchName);
};

// Validate inspection data
export const validateInspectionData = (data) => {
  try {
    // Check required fields
    if (!data.client_name || data.client_name.toString().trim() === '') {
      console.log('❌ Validation failed: Client name is required');
      return false;
    }

    if (!data.industry_name || data.industry_name.toString().trim() === '') {
      console.log('❌ Validation failed: Industry name is required');
      return false;
    }

    if (!data.branch_name || data.branch_name.toString().trim() === '') {
      console.log('❌ Validation failed: Branch name is required');
      return false;
    }

    // Check if location data exists
    if (!data.location_points || data.total_location_points === 0) {
      console.log('⚠️ Warning: No location data captured');
    }

    // Check if photos exist
    if (!data.site_photos || data.site_photos.length === 0) {
      console.log('⚠️ Warning: No photos uploaded');
    }

    console.log('✅ Inspection data validation passed');
    return true;
  } catch (error) {
    console.log('❌ Error validating inspection data:', error);
    return false;
  }
};

// Export inspection data
export const exportInspectionData = async (inspectionId, format = 'pdf') => {
  try {
    console.log(`📤 Exporting inspection ${inspectionId} as ${format}`);
    const response = await api.get(`/inspections/${inspectionId}/export/`, {
      params: { format },
      responseType: 'blob'
    });
    console.log('✅ Inspection data exported successfully');
    return response.data;
  } catch (error) {
    console.error('❌ Error exporting inspection data:', error);
    throw error;
  }
};

// Get inspection timeline
export const getInspectionTimeline = async (inspectionId) => {
  try {
    console.log('📅 Fetching inspection timeline:', inspectionId);
    const response = await api.get(`/inspections/${inspectionId}/timeline/`);
    console.log(`✅ Timeline loaded with ${response.data.length} events`);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching inspection timeline:', error);
    return [];
  }
};

// Get inspection summary
export const getInspectionSummary = async (inspectionId) => {
  try {
    console.log('📄 Fetching inspection summary:', inspectionId);
    const response = await api.get(`/inspections/${inspectionId}/summary/`);
    console.log('✅ Inspection summary loaded');
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching inspection summary:', error);
    return null;
  }
};

// Download inspection report
export const downloadInspectionReport = async (inspectionId) => {
  try {
    console.log('📥 Downloading inspection report:', inspectionId);
    const response = await api.get(`/inspections/${inspectionId}/report/`, {
      responseType: 'blob'
    });
    console.log('✅ Inspection report downloaded');
    return response.data;
  } catch (error) {
    console.error('❌ Error downloading inspection report:', error);
    throw error;
  }
};

// Get inspection comments
export const getInspectionComments = async (inspectionId) => {
  try {
    console.log('💬 Fetching inspection comments:', inspectionId);
    const response = await api.get(`/inspections/${inspectionId}/comments/`);
    console.log(`✅ Loaded ${response.data.length} comments`);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching inspection comments:', error);
    return [];
  }
};

// Add inspection comment
export const addInspectionComment = async (inspectionId, comment) => {
  try {
    console.log('➕ Adding inspection comment:', inspectionId);
    const response = await api.post(`/inspections/${inspectionId}/comments/`, {
      comment
    });
    console.log('✅ Comment added successfully');
    return response.data;
  } catch (error) {
    console.error('❌ Error adding inspection comment:', error);
    throw error;
  }
};

// Get inspection history
export const getInspectionHistory = async (inspectionId) => {
  try {
    console.log('📖 Fetching inspection history:', inspectionId);
    const response = await api.get(`/inspections/${inspectionId}/history/`);
    console.log(`✅ Loaded ${response.data.length} history entries`);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching inspection history:', error);
    return [];
  }
};

// Duplicate inspection
export const duplicateInspection = async (inspectionId) => {
  try {
    console.log('📋 Duplicating inspection:', inspectionId);
    const response = await api.post(`/inspections/${inspectionId}/duplicate/`);
    console.log('✅ Inspection duplicated successfully');
    return response.data;
  } catch (error) {
    console.error('❌ Error duplicating inspection:', error);
    throw error;
  }
};

// Get inspection templates
export const getInspectionTemplates = async () => {
  try {
    console.log('📝 Fetching inspection templates');
    const response = await api.get('/inspection-templates/');
    console.log(`✅ Loaded ${response.data.length} templates`);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching inspection templates:', error);
    return [];
  }
};

// Create inspection from template
export const createInspectionFromTemplate = async (templateId, inspectionData) => {
  try {
    console.log('🎨 Creating inspection from template:', templateId);
    const response = await api.post(`/inspection-templates/${templateId}/create-inspection/`, inspectionData);
    console.log('✅ Inspection created from template');
    return response.data;
  } catch (error) {
    console.error('❌ Error creating inspection from template:', error);
    throw error;
  }
};

// Get dashboard overview
export const getDashboardOverview = async () => {
  try {
    console.log('📊 Fetching dashboard overview');
    const response = await api.get('/dashboard/overview/');
    console.log('✅ Dashboard overview loaded');
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching dashboard overview:', error);
    return {};
  }
};

// Get notifications
export const getNotifications = async () => {
  try {
    console.log('🔔 Fetching notifications');
    const response = await api.get('/notifications/');
    console.log(`✅ Loaded ${response.data.length} notifications`);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching notifications:', error);
    return [];
  }
};

// Mark notification as read
export const markNotificationAsRead = async (notificationId) => {
  try {
    console.log('📭 Marking notification as read:', notificationId);
    const response = await api.patch(`/notifications/${notificationId}/mark-read/`);
    console.log('✅ Notification marked as read');
    return response.data;
  } catch (error) {
    console.error('❌ Error marking notification as read:', error);
    throw error;
  }
};

// Get inspection progress
export const getInspectionProgress = async (inspectionId) => {
  try {
    console.log('📈 Fetching inspection progress:', inspectionId);
    const response = await api.get(`/inspections/${inspectionId}/progress/`);
    console.log('✅ Inspection progress loaded');
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching inspection progress:', error);
    return {};
  }
};

// ✅ NEW FUNCTIONS FOR ADMIN DASHBOARD - ADDED AT THE END
// services/inspectionService.js - Update the getAdminInspectionStats function
export const getAdminInspectionStats = async () => {
  try {
    console.log('🔄 Fetching admin inspection stats from API...');
    const response = await api.get('/api/admin/inspection-stats/');
    console.log('📊 Admin Stats API Response:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching admin inspection stats:', error);
    // Return default structure in case of error
    return {
      all: 0,
      pending: 0,
      approved: 0,
      rejected: 0,
      inProgress: 0,
      completed: 0,
      statusDistribution: [],
      branchWise: [],
      monthlyTrend: []
    };
  }
};

// src/services/inspectionService.js - getAdminInspectionsByStatus function
// src/services/inspectionService.js - getAdminInspectionsByStatus function
export const getAdminInspectionsByStatus = async (status) => {
  try {
    console.log('📋 Fetching admin inspections with status:', status);
    
    // Build URL parameters - send status even if it's 'all'
    const params = {};
    if (status && status !== 'all') {
      params.status = status;
    }
    // For 'all', we don't send any status filter
    
    console.log('🔧 API params:', params);
    
    const response = await api.get('/api/admin/inspections/', { params });
    
    console.log(`✅ Loaded ${response.data.length} admin inspections`);
    console.log('🔍 First inspection status:', response.data.length > 0 ? response.data[0].status : 'No data');
    
    return response.data;
  } catch (error) {
    console.error(`❌ Error fetching admin inspections with status ${status}:`, error);
    console.error('Error details:', error.response?.data);
    return [];
  }
};

// নতুন function-এর নাম change করুন
export const getAdminInspectionAnalytics = async () => {
  try {
    console.log('📈 Fetching admin inspection analytics...');
    const response = await api.get('/api/admin/analytics/');
    console.log('✅ Admin analytics data loaded:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching admin analytics:', error);
    return {
      status_distribution: [],
      branch_distribution: [],
      monthly_trend: [],
      quick_stats: {
        approval_rate: 0,
        pending_rate: 0,
        total_inspections: 0,
        avg_per_month: 0
      }
    };
  }
};

// export const getAdminInspectionById = async (id) => {
//   try {
//     console.log('🔄 Fetching admin inspection details:', id);
//     const response = await api.get(`/api/admin/inspections/${id}/`);
//     console.log('✅ Admin inspection details loaded:', response.data);
//     return response.data;
//   } catch (error) {
//     console.error(`❌ Error fetching admin inspection ${id}:`, error);
//     throw error;
//   }
// };


// services/inspectionService.js - getAdminInspectionById function
// services/inspectionService.js - getAdminInspectionById function
// services/inspectionService.js - getAdminInspectionById function
export const getAdminInspectionById = async (inspectionId) => {
  try {
    console.log('🔄 Fetching admin inspection details:', inspectionId);
    const response = await api.get(`/api/admin/inspections/${inspectionId}/`);
    console.log('✅ Raw API response:', response.data);
    
    const inspection = response.data;
    
    // Debug: Check what's actually in the media fields
    console.log('🔍 Raw media data from API:');
    console.log('Site Photos:', inspection.site_photos);
    console.log('Site Video:', inspection.site_video);
    console.log('Uploaded Documents:', inspection.uploaded_documents);
    
    // Process media files with proper base64 and file path handling
    const processMediaField = (field, fieldName) => {
      console.log(`🔄 Processing ${fieldName}:`, field);
      
      if (!field) {
        console.log(`📭 ${fieldName} is empty`);
        return [];
      }
      
      // If it's a string, try to parse it as JSON
      if (typeof field === 'string') {
        try {
          const parsed = JSON.parse(field);
          console.log(`✅ Parsed ${fieldName} from string:`, parsed);
          field = parsed;
        } catch (e) {
          console.log(`❌ Could not parse ${fieldName} as JSON, treating as raw data`);
        }
      }
      
      if (Array.isArray(field)) {
        console.log(`✅ ${fieldName} is array with ${field.length} items`);
        return field.map((item, index) => {
          // Handle base64 photos
          if (fieldName === 'site_photos') {
            if (item.base64_data) {
              console.log(`🖼️ Photo ${index} has base64 data`);
              return {
                url: item.base64_data.startsWith('data:') ? item.base64_data : `data:image/jpeg;base64,${item.base64_data}`,
                name: item.file_name || `Photo ${index + 1}`,
                type: 'photo',
                file_size: item.file_size,
                ...item
              };
            } else if (item.file_path) {
              console.log(`🖼️ Photo ${index} has file path:`, item.file_path);
              return {
                url: item.file_path,
                name: item.file_name || `Photo ${index + 1}`,
                type: 'photo',
                file_size: item.file_size,
                ...item
              };
            }
          }
          
          // Handle document file paths
          if (fieldName === 'uploaded_documents') {
            if (item.file_path) {
              console.log(`📄 Document ${index} has file path:`, item.file_path);
              return {
                url: item.file_path,
                name: item.file_name || item.name || `Document ${index + 1}`,
                type: 'document',
                file_size: item.file_size,
                ...item
              };
            } else if (item.base64_data) {
              console.log(`📄 Document ${index} has base64 data`);
              return {
                url: item.base64_data.startsWith('data:') ? item.base64_data : `data:application/pdf;base64,${item.base64_data}`,
                name: item.file_name || item.name || `Document ${index + 1}`,
                type: 'document',
                file_size: item.file_size,
                ...item
              };
            }
          }
          
          // Handle video files
          if (fieldName === 'site_video') {
            if (item.file_path || item.base64_data) {
              console.log(`🎥 Video ${index} has video data`);
              const videoUrl = item.file_path || 
                (item.base64_data?.startsWith('data:') ? item.base64_data : `data:video/mp4;base64,${item.base64_data}`);
              return {
                url: videoUrl,
                name: item.file_name || `Video ${index + 1}`,
                type: 'video',
                file_size: item.file_size,
                ...item
              };
            }
          }
          
          // Fallback for any object
          if (typeof item === 'object' && item !== null) {
            console.log(`📦 ${fieldName}[${index}] is object:`, item);
            return {
              url: item.url || item.file_path || item.base64_data,
              name: item.file_name || item.name || `Item ${index + 1}`,
              type: fieldName.includes('photo') ? 'photo' : 
                    fieldName.includes('video') ? 'video' : 'document',
              file_size: item.file_size,
              ...item
            };
          }
          
          // Fallback for strings
          if (typeof item === 'string') {
            console.log(`📝 ${fieldName}[${index}] is string:`, item);
            return {
              url: item,
              name: `Item ${index + 1}`,
              type: fieldName.includes('photo') ? 'photo' : 
                    fieldName.includes('video') ? 'video' : 'document'
            };
          }
          
          console.log(`❓ ${fieldName}[${index}] unknown type:`, typeof item, item);
          return {
            url: '',
            name: `Unknown Item ${index + 1}`,
            type: 'unknown'
          };
        });
      } else {
        console.log(`⚠️ ${fieldName} is not an array:`, typeof field, field);
        return [];
      }
    };

    // Process each media field
    inspection.site_photos = processMediaField(inspection.site_photos, 'site_photos');
    inspection.site_video = processMediaField(inspection.site_video, 'site_video');
    inspection.uploaded_documents = processMediaField(inspection.uploaded_documents, 'uploaded_documents');

    console.log('🎯 Final processed inspection data:', {
      id: inspection.id,
      client_name: inspection.client_name,
      photos: inspection.site_photos?.length || 0,
      videos: inspection.site_video?.length || 0,
      documents: inspection.uploaded_documents?.length || 0
    });

    return inspection;
  } catch (error) {
    console.error('❌ Error fetching admin inspection:', error);
    console.error('Error response:', error.response?.data);
    throw error;
  }
};

// services/inspectionService.js - নিচের অংশে যোগ করুন

// Get all inspectors for admin
export const getAdminInspectors = async () => {
  try {
    console.log('🔄 Fetching all inspectors...');
    const response = await api.get('/api/admin/inspectors/');
    console.log('✅ Inspectors loaded:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching inspectors:', error);
    console.error('Error details:', error.response?.data);
    throw error;
  }
};
export default {
  getAdminInspectors,
  getInspectionStats,
  getInspectionsByStatus,
  getInspectionById,
  updateInspectionStatus,
  getNewInspections,
  getBranchInspectionStats,
  getInspectorStats,
  getAllInspections,
  createNewInspection,
  updateInspection,
  deleteInspection,
  searchInspections,
  getInspectionsByClient,
  getRecentInspections,
  bulkUpdateInspectionStatus,
  getInspectionAnalytics, // ✅ পুরোনোটি রাখুন
  uploadInspectionDocuments,
  getUserProfile,
  getCurrentUser,
  refreshToken,
  isAuthenticated,
  logout,
  getBranchName,
  saveBranchName,
  validateInspectionData,
  exportInspectionData,
  getInspectionTimeline,
  getInspectionSummary,
  downloadInspectionReport,
  getInspectionComments,
  addInspectionComment,
  getInspectionHistory,
  duplicateInspection,
  getInspectionTemplates,
  createInspectionFromTemplate,
  getDashboardOverview,
  getNotifications,
  markNotificationAsRead,
  getInspectionProgress,
  // ✅ NEW FUNCTIONS ADDED TO EXPORT
  getAdminInspectionStats,
  getAdminInspectionsByStatus,
  getAdminInspectionById,
  getAdminInspectionAnalytics // ✅ নতুনটি add করুন
};