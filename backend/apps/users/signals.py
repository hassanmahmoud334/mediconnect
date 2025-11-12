from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import CustomUser
from apps.profiles.models import DoctorProfile, PatientProfile
@receiver(post_save, sender=CustomUser)
def create_profiles(sender, instance, created, **kwargs):
    if created:
        if instance.role == 'doctor':
            DoctorProfile.objects.create(user=instance)
        elif instance.role == 'patient':
            PatientProfile.objects.create(user=instance)
