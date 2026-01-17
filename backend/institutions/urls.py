# institutions/urls.py
from django.urls import path
from .views import ODNListView, KOListView

urlpatterns = [
    path("odn/", ODNListView.as_view(), name="odn-list"),
    path("ko/", KOListView.as_view(), name="ko-list"),
]
