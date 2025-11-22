# events/urls.py
from django.urls import path
from .views import *

urlpatterns = [
    path('list/',EventListView.as_view(), name ='events-detail-api'),
]
