from django.urls import path
from .views import CategoryListView, PreferenceListCreateUpdateView

urlpatterns = [
    path('categories/', CategoryListView.as_view(), name='notification-categories'),
    path('preferences/', PreferenceListCreateUpdateView.as_view(), name='notification-preferences'),
]
