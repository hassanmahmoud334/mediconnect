from rest_framework import generics, permissions, status
from rest_framework.response import Response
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
        return Availability.objects.filter(doctor=self.request.user.doctor_profile)

    def perform_create(self, serializer):
        serializer.save(doctor=self.request.user.doctor_profile)

    def create(self, request, *args, **kwargs):
        is_many = isinstance(request.data, list)
        serializer = self.get_serializer(data=request.data, many=is_many)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class SpecialtyListCreate(generics.ListCreateAPIView):
    queryset = Specialty.objects.all()
    serializer_class = SpecialtySerializer
    permission_classes = [permissions.AllowAny]

