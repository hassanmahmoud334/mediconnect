from apps.profiles.models import Availability
from .models import Appointment
def validate_appointment(doctor_user, date_time):
    day_name = date_time.strftime('%A')
    slot_exists = Availability.objects.filter(doctor__user=doctor_user, day=day_name, start_time__lte=date_time.time(), end_time__gt=date_time.time()).exists()
    if not slot_exists:
        return False
    double_booked = Appointment.objects.filter(doctor=doctor_user, date_time=date_time, status__in=['pending','confirmed']).exists()
    return not double_booked
