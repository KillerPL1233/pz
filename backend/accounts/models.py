from django.contrib.auth import get_user_model

User = get_user_model()


class UserPreview(User):
    """
    Proxy model tylko do podglądu użytkowników w panelu admina.
    Nie tworzy nowej tabeli w bazie.
    """
    class Meta:
        proxy = True
        verbose_name = "Użytkownik"
        verbose_name_plural = "Użytkownicy"