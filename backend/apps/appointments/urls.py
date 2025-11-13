from django.urls import path
from .views import AppointmentCreateView, MyAppointmentsList, UpdateAppointmentStatusView
urlpatterns = [
    path('create/', AppointmentCreateView.as_view(), name='appointment-create'), 
    path('me/', MyAppointmentsList.as_view(), name='my-appointments'),
    path('<int:pk>/status/', UpdateAppointmentStatusView.as_view(), name='appointment-update-status')

    ]
