from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Ad, AdImage


# =========================
# 🔐 Регистрация пользователя
# =========================
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)
    password2 = serializers.CharField(write_only=True, min_length=6)

    class Meta:
        model = User
        fields = (
            "id",
            "username",
            "email",
            "password",
            "password2",
        )

    def validate(self, data):
        if data["password"] != data["password2"]:
            raise serializers.ValidationError("Пароли не совпадают")
        return data

    def create(self, validated_data):
        validated_data.pop("password2")

        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data.get("email", ""),
            password=validated_data["password"],
        )
        return user


# =========================
# 🖼️ Изображения объявлений
# =========================
class AdImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdImage
        fields = (
            'id',
            'ad',
            'image',
            'uploaded_at',
        )


# =========================
# 📦 Объявления
# =========================
class AdSerializer(serializers.ModelSerializer):
    author = serializers.ReadOnlyField(source='author.username')
    images = AdImageSerializer(many=True, read_only=True)

    class Meta:
        model = Ad
        fields = (
            'id',
            'author',
            'title',
            'description',
            'price',
            'category',
            'is_active',
            'created_at',
            'images',
        )
