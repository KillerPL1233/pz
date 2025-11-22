# institutions/urls.py
from django.urls import path
from .views import ODNListView

urlpatterns = [
    path("", ODNListView.as_view(), name="odn-list"),
]
