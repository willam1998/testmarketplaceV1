from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAuthenticated
from rest_framework.exceptions import PermissionDenied
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import Ad, AdImage
from .serializers import (
    AdSerializer,
    AdImageSerializer,
    RegisterSerializer,
)
from .permissions import IsAuthorOrReadOnly, IsAdAuthor


# =========================
# 👤 Регистрация пользователя
# =========================
class RegisterView(APIView):
    permission_classes = []  # доступно всем

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Пользователь успешно создан"},
                status=status.HTTP_201_CREATED,
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# =========================
# 📦 Объявления
# =========================
class AdViewSet(ModelViewSet):
    """
    Объявления:
    - читать могут все
    - создавать — только авторизованные
    - редактировать / удалять — только автор
    """
    queryset = Ad.objects.all()
    serializer_class = AdSerializer
    permission_classes = [IsAuthenticatedOrReadOnly, IsAuthorOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)


# =========================
# 🖼️ Изображения
# =========================
class AdImageViewSet(ModelViewSet):
    """
    Изображения:
    - читать могут все
    - добавлять и удалять — только автор объявления
    """
    queryset = AdImage.objects.all()
    serializer_class = AdImageSerializer
    permission_classes = [IsAuthenticated, IsAdAuthor]

    def perform_create(self, serializer):
        ad = serializer.validated_data['ad']

        if ad.author != self.request.user:
            raise PermissionDenied("Вы не автор этого объявления")

        serializer.save()
