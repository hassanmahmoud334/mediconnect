from django.db import models
from django.conf import settings
class Specialty(models.Model):
    name = models.CharField(max_length=120)
    def __str__(self): return self.name
class DoctorProfile(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='doctor_profile')
    specialty = models.ForeignKey(Specialty, null=True, blank=True, on_delete=models.SET_NULL)
    bio = models.TextField(blank=True)
    contact = models.CharField(max_length=100, blank=True)
    def __str__(self): return f"Dr {self.user.get_full_name() or self.user.username}"
class PatientProfile(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='patient_profile')
    medical_info = models.TextField(blank=True)
    def __str__(self): return self.user.get_full_name() or self.user.username
DAYS = [('Monday','Monday'),('Tuesday','Tuesday'),('Wednesday','Wednesday'),('Thursday','Thursday'),('Friday','Friday'),('Saturday','Saturday'),('Sunday','Sunday')]
class Availability(models.Model):
    doctor = models.ForeignKey(DoctorProfile, on_delete=models.CASCADE, related_name='availability')
    day = models.CharField(max_length=20, choices=DAYS)
    start_time = models.TimeField()
    end_time = models.TimeField()
    class Meta: 
        ordering = ['day','start_time']
