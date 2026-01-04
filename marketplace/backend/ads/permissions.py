from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsAuthorOrReadOnly(BasePermission):
    """
    Объявления (Ad):
    - читать могут все
    - изменять и удалять только автор
    """

    def has_object_permission(self, request, view, obj):
        # чтение — всем
        if request.method in SAFE_METHODS:
            return True

        # изменение — только автор объявления
        return obj.author == request.user


class IsAdAuthor(BasePermission):
    """
    Изображения (AdImage):
    - читать могут все
    - удалять только автор объявления
    """

    def has_object_permission(self, request, view, obj):
        # чтение — всем
        if request.method in SAFE_METHODS:
            return True

        # DELETE — только автор объявления
        return obj.ad.author == request.user
