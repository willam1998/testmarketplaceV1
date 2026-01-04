from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import (
    AdViewSet,
    AdImageViewSet,
    RegisterView,
)

router = DefaultRouter()
router.register(r'ads', AdViewSet, basename='ads')
router.register(r'ad-images', AdImageViewSet, basename='ad-images')

urlpatterns = [
    # 👤 регистрация
    path('register/', RegisterView.as_view(), name='register'),
]

# API routes от router
urlpatterns += router.urls
