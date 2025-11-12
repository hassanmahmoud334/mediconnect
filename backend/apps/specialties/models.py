from django.db import models
class Specialty(models.Model):
    name = models.CharField(max_length=120)
    def __str__(self): return self.name
