from rest_framework import generics, permissions
from .models import DoctorProfile, Availability, Specialty
from .serializers import DoctorProfileSerializer, AvailabilitySerializer, SpecialtySerializer
from rest_framework.permissions import IsAuthenticated

class DoctorProfileUpdateView(generics.RetrieveUpdateAPIView):
    queryset = DoctorProfile.objects.select_related('user','specialty').all()
    serializer_class = DoctorProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user.doctor_profile
class DoctorListView(generics.ListAPIView):
    queryset = DoctorProfile.objects.select_related('user','specialty').all()
    serializer_class = DoctorProfileSerializer
    permission_classes = [permissions.AllowAny]

class DoctorDetailView(generics.RetrieveAPIView):
    queryset = DoctorProfile.objects.select_related('user','specialty').all()
    serializer_class = DoctorProfileSerializer
    permission_classes = [permissions.AllowAny]

class AvailabilityListCreateView(generics.ListCreateAPIView):
    serializer_class = AvailabilitySerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        doctor = self.request.query_params.get('doctor')
        if doctor:
            return Availability.objects.filter(doctor_id=doctor)
        return Availability.objects.all()
    def perform_create(self, serializer):
        # only doctor owner can create availability
        doctor = serializer.validated_data['doctor']
        if self.request.user != doctor.user:
            raise PermissionError('Only the doctor can create availability for themselves.')
        serializer.save()

class SpecialtyListCreate(generics.ListCreateAPIView):
    queryset = Specialty.objects.all()
    serializer_class = SpecialtySerializer
    permission_classes = [permissions.AllowAny]

