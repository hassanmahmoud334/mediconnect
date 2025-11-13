from django.urls import path
from .views import DoctorListView, AvailabilityListCreateView, DoctorProfileUpdateView, SpecialtyListCreate, DoctorDetailView
urlpatterns = [
    path('doctors/', DoctorListView.as_view(), name='doctors'),
    path('doctors/<int:pk>/', DoctorDetailView.as_view(), name='doctor-detail'),
    path('availability/', AvailabilityListCreateView.as_view(), name='availability'),
    path('specialties/', SpecialtyListCreate.as_view(), name='specialties'),
    path('doctor/profile/', DoctorProfileUpdateView.as_view(), name='doctor-profile-update'),
    
]
