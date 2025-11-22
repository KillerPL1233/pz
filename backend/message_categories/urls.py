from django.urls import path
from .views import (
    TeacherMessageCategoryListView,
    UserMessageCategoryPreferencesView,
    UserMessageCategoryPreferenceDetailView
)

urlpatterns = [
    path("categories/", TeacherMessageCategoryListView.as_view(), name="teacher-message-categories"),
    path("preferences/", UserMessageCategoryPreferencesView.as_view(), name="user-message-category-preferences"),
    path("preferences/<int:pk>/", UserMessageCategoryPreferenceDetailView.as_view(), name="user-message-category-preference-detail"),
]
