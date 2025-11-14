from rest_framework import serializers
from .models import DoctorProfile, Availability, Specialty
from apps.users.serializers import UserSerializer
class SpecialtySerializer(serializers.ModelSerializer):
    class Meta: 
        model = Specialty
        fields = ['id','name']

class AvailabilitySerializer(serializers.ModelSerializer):
    doctor = serializers.PrimaryKeyRelatedField(read_only=True)
    class Meta: 
        model = Availability
        fields = ['id','doctor','day','start_time','end_time']

class DoctorProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    specialty = SpecialtySerializer(read_only=True)
    availability = AvailabilitySerializer(many=True, read_only=True)
    class Meta: 
        model = DoctorProfile
        fields = ['id','user','specialty','bio','contact', 'availability']
