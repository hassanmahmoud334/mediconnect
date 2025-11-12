from django.urls import path
from .views import SpecialtyListCreate
urlpatterns = [path('', SpecialtyListCreate.as_view(), name='specialty-list')]
