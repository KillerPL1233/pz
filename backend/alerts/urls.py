from django.urls import path
from .views import AlertListView, MarkAlertReadView

urlpatterns = [
    path('', AlertListView.as_view(), name='alerts-list'),
    path('<int:pk>/read/', MarkAlertReadView.as_view(), name='alert-read'),
]