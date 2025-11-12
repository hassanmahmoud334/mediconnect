from django.db import models
from django.conf import settings
class Appointment(models.Model):
    STATUS_CHOICES = [('pending','Pending'),('confirmed','Confirmed'),('completed','Completed'),('cancelled','Cancelled')]
    patient = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='appointments', on_delete=models.CASCADE)
    doctor = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='doctor_appointments', on_delete=models.CASCADE)
    date_time = models.DateTimeField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    notes = models.TextField(blank=True)
    class Meta: ordering = ['date_time']
    def __str__(self): return f"Appt {self.id} - {self.patient} with {self.doctor} at {self.date_time}"
