from rest_framework import generics, permissions, status
from .models import Appointment
from .serializers import AppointmentSerializer
from .services import validate_appointment
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
class AppointmentCreateView(generics.CreateAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    permission_classes = [IsAuthenticated]
    def create(self, request, *args, **kwargs):
        data = request.data.copy()
        data['patient'] = request.user.id
        serializer = self.get_serializer(data=data)
        serializer.is_valid(raise_exception=True)
        doctor = serializer.validated_data['doctor']
        date_time = serializer.validated_data['date_time']
        if not validate_appointment(doctor, date_time):
            return Response({'detail':'Doctor not available or time double-booked.'}, status=status.HTTP_400_BAD_REQUEST)
        self.perform_create(serializer)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
class MyAppointmentsList(generics.ListAPIView):
    serializer_class = AppointmentSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        user = self.request.user
        role = user.role
        if role == 'doctor':
            return Appointment.objects.filter(doctor=user)
        return Appointment.objects.filter(patient=user)

class UpdateAppointmentStatusView(generics.UpdateAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    permission_classes = [IsAuthenticated]
    def patch(self, request, *args, **kwargs):
        appointment = self.get_object()
        status_value = request.data.get('status')
        if status_value not in dict(Appointment.STATUS_CHOICES).keys():
            return Response({'detail':'Invalid status'}, status=status.HTTP_400_BAD_REQUEST)
        appointment.status = status_value
        appointment.save()
        return Response(AppointmentSerializer(appointment).data)