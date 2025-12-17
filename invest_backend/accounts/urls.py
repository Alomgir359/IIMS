


# accounts/urls.py
from django.urls import path, include
from . import views

from rest_framework.routers import DefaultRouter
from .views import (
    CustomTokenObtainView, UserListCreateView,AdminDashboardStatsView,
    PasswordResetView, PasswordResetConfirmView,
    create_branch_admin, list_branch_admins,
    create_inspector, list_inspectors,
    update_user, delete_user,
    InspectionViewSet, branch_admin_stats,
    create_new_inspection, list_new_inspections,
    get_current_user,  # NEW IMPORT
    admin_inspection_stats, admin_inspections_list, admin_inspection_detail  # NEW IMPORTS
)

router = DefaultRouter()
router.register(r'inspections', InspectionViewSet, basename='inspection')

urlpatterns = [
    path('', include(router.urls)),
    path('token/', CustomTokenObtainView.as_view(), name='token_obtain'),
    path('users/', UserListCreateView.as_view(), name='users'),
    path('password_reset/', PasswordResetView.as_view(), name='password_reset'),
    path('password_reset_confirm/', PasswordResetConfirmView.as_view(), name='password_reset_confirm'),
    path('branch-admin/create/', create_branch_admin),
    path('branch-admin/list/', list_branch_admins),
    path('inspector/create/', create_inspector),
    path('inspector/list/', list_inspectors),
    path('user/update/<int:user_id>/', update_user),
    path('user/delete/<int:user_id>/', delete_user),
    path('inspection/stats/', views.inspection_stats, name='inspection_stats'),
    path('branch/inspection-stats/', branch_admin_stats, name='branch_admin_stats'),

    # NEW URLs ADDED for inspector dashboard
    path('inspections/stats/', views.InspectionViewSet.as_view({'get': 'stats'}), name='inspections-stats'),
    path('inspections/by_status/', views.InspectionViewSet.as_view({'get': 'by_status'}), name='inspections-by-status'),
    
    # NEW URLs for New Inspection
    path('new-inspections/create/', create_new_inspection, name='create-new-inspection'),
    path('new-inspections/list/', list_new_inspections, name='list-new-inspections'),
    
    # NEW URL for current user
    path('current-user/', get_current_user, name='current-user'),
    
    # ✅ NEW URLs FOR ADMIN DASHBOARD (ADD THESE AT THE END)
    path('api/admin/inspection-stats/', AdminDashboardStatsView.as_view(), name='admin-dashboard-stats'),

    path('api/admin/stats/', admin_inspection_stats, name='admin_inspection_stats'),
    path('api/admin/inspections/', admin_inspections_list, name='admin_inspections_list'),
    path('api/admin/inspections/<int:inspection_id>/', admin_inspection_detail, name='admin_inspection_detail'),
    path('api/admin/analytics/', views.inspection_analytics, name='inspection_analytics'),
    path('api/admin/inspectors/', views.admin_inspectors_list, name='admin_inspectors_list'),


]