from datetime import __all__
from rest_framework import serializers
from .models import UserData
from .models import Product

class UserDataSerializer(serializers.ModelSerializer):
    class Meta:
        model=UserData
        fields=['username','password','mobno']

class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model=Product
        fields='__all__'