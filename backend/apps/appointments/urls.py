from django.urls import path
from .views import AppointmentCreateView, MyAppointmentsList
urlpatterns = [path('create/', AppointmentCreateView.as_view(), name='appointment-create'), path('me/', MyAppointmentsList.as_view(), name='my-appointments')]
