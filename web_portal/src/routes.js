

// // src/routes.js
// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import ProtectedRoute from './components/common/ProtectedRoute';
// import AdminDashboard from './components/admin/Dashboard';
// import BranchAdminDashboard from './components/branch_admin/Dashboard';
// import InspectorDashboard from './components/inspector/Dashboard';
// import CreateInspection from './components/branch_admin/CreateInspection';
// import InspectionForm from './components/inspector/InspectionForm';
// import AssignedInspections from './components/inspector/AssignedInspections';
// import CreateBranchAdmin from './components/admin/CreateBranchAdmin'; // নতুন import
// import BranchAdminsList from './components/admin/BranchAdminsList'; // নতুন import

// // ✅ এটা উপরে নিয়ে আসো
// const DashboardRedirect = () => {
//   const user = JSON.parse(localStorage.getItem('user') || '{}');
  
//   switch (user.role) {
//     case 'admin':
//       return <Navigate to="/admin/dashboard" replace />;
//     case 'branch_admin':
//       return <Navigate to="/branch-admin/dashboard" replace />;
//     case 'inspector':
//       return <Navigate to="/inspector/dashboard" replace />;
//     default:
//       return <Navigate to="/login" replace />;
//   }
// };

// export const routes = [
//   {
//     path: '/',
//     element: <Navigate to="/dashboard" replace />
//   },
//   {
//     path: '/dashboard',
//     element: <ProtectedRoute><DashboardRedirect /></ProtectedRoute>
//   },
//   {
//     path: '/admin/dashboard',
//     element: <ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>
//   },
//   {
//     path: '/branch-admin/dashboard',
//     element: <ProtectedRoute roles={['branch_admin']}><BranchAdminDashboard /></ProtectedRoute>
//   },
//   {
//     path: '/inspector/dashboard',
//     element: <ProtectedRoute roles={['inspector']}><InspectorDashboard /></ProtectedRoute>
//   },
//   {
//     path: '/branch-admin/create-inspection',
//     element: <ProtectedRoute roles={['branch_admin']}><CreateInspection /></ProtectedRoute>
//   },
//   {
//     path: '/inspector/inspection/:id',
//     element: <ProtectedRoute roles={['inspector']}><InspectionForm /></ProtectedRoute>
//   },
//   {
//     path: '/inspector/assigned-inspections',
//     element: <ProtectedRoute roles={['inspector']}><AssignedInspections /></ProtectedRoute>
//   },
//   // ✅ নতুন রাউট যোগ করুন
//   {
//     path: '/admin/create-branch-admin',
//     element: <ProtectedRoute roles={['admin']}><CreateBranchAdmin /></ProtectedRoute>
//   },
//   {
//     path: '/admin/branch-admins',
//     element: <ProtectedRoute roles={['admin']}><BranchAdminsList /></ProtectedRoute>
//   }
// ];

// src/routes.js
import React from 'react';
import { Navigate } from 'react-router-dom';
import ProtectedRoute from './components/common/ProtectedRoute';
import AdminDashboard from './components/admin/Dashboard';
import BranchAdminDashboard from './components/branch_admin/Dashboard';
import InspectorDashboard from './components/inspector/Dashboard';
import CreateInspection from './components/branch_admin/CreateInspection';
import InspectionForm from './components/inspector/InspectionForm';
import AssignedInspections from './components/inspector/AssignedInspections';
import CreateBranchAdmin from './components/admin/CreateBranchAdmin'; // নতুন import
import BranchAdminsList from './components/admin/BranchAdminsList'; // নতুন import

// Admin Dashboard Components - নতুন import
import InspectionsListPage from './components/admin/InspectionsListPage';
import InspectionDetailsPage from './components/admin/InspectionDetailsPage';

// ✅ এটা উপরে নিয়ে আসো
const DashboardRedirect = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  switch (user.role) {
    case 'admin':
      return <Navigate to="/admin/dashboard" replace />;
    case 'branch_admin':
      return <Navigate to="/branch-admin/dashboard" replace />;
    case 'inspector':
      return <Navigate to="/inspector/dashboard" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
};

export const routes = [
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />
  },
  {
    path: '/dashboard',
    element: <ProtectedRoute><DashboardRedirect /></ProtectedRoute>
  },
  {
    path: '/admin/dashboard',
    element: <ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>
  },
  {
    path: '/branch-admin/dashboard',
    element: <ProtectedRoute roles={['branch_admin']}><BranchAdminDashboard /></ProtectedRoute>
  },
  {
    path: '/inspector/dashboard',
    element: <ProtectedRoute roles={['inspector']}><InspectorDashboard /></ProtectedRoute>
  },
  {
    path: '/branch-admin/create-inspection',
    element: <ProtectedRoute roles={['branch_admin']}><CreateInspection /></ProtectedRoute>
  },
  {
    path: '/inspector/inspection/:id',
    element: <ProtectedRoute roles={['inspector']}><InspectionForm /></ProtectedRoute>
  },
  {
    path: '/inspector/assigned-inspections',
    element: <ProtectedRoute roles={['inspector']}><AssignedInspections /></ProtectedRoute>
  },
  // ✅ নতুন রাউট যোগ করুন
  {
    path: '/admin/create-branch-admin',
    element: <ProtectedRoute roles={['admin']}><CreateBranchAdmin /></ProtectedRoute>
  },
  {
    path: '/admin/branch-admins',
    element: <ProtectedRoute roles={['admin']}><BranchAdminsList /></ProtectedRoute>
  },
  // ✅ নতুন Inspection Management রাউট যোগ করুন
  {
    path: '/admin/inspections',
    element: <ProtectedRoute roles={['admin']}><InspectionsListPage /></ProtectedRoute>
  },
  {
    path: '/admin/inspections/:id',
    element: <ProtectedRoute roles={['admin']}><InspectionDetailsPage /></ProtectedRoute>
  }
];