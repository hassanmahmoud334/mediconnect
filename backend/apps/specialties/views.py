from rest_framework import generics, permissions
from .models import Specialty
from .serializers import SpecialtySerializer
class SpecialtyListCreate(generics.ListCreateAPIView):
    queryset = Specialty.objects.all()
    serializer_class = SpecialtySerializer
    permission_classes = [permissions.AllowAny]
