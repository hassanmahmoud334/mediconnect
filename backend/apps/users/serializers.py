from rest_framework import serializers
from .models import CustomUser
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = ['id','username','email','first_name','last_name','role']
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    class Meta:
        model = CustomUser
        fields = ['username','email','password','role','first_name','last_name']
    def create(self,validated):
        user = CustomUser(username=validated['username'], email=validated.get('email',''), role=validated.get('role','patient'), first_name=validated.get('first_name',''), last_name=validated.get('last_name',''))
        user.set_password(validated['password'])
        user.save()
        return user
