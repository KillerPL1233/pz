# institutions/urls.py
from django.urls import path
from .views import ODNListView, KOListView
from .views import ODNListView, KOListView, InstitutionCitiesView

urlpatterns = [
    path("odn/", ODNListView.as_view(), name="odn-list"),
    path("ko/", KOListView.as_view(), name="ko-list"),
    path("cities/", InstitutionCitiesView.as_view()),
]
