from django.urls import path
from .views import AlertListView, MarkAlertReadView, ToggleGlobalMuteView


urlpatterns = [
    path('', AlertListView.as_view(), name='alerts-list'),
    path('<int:pk>/read/', MarkAlertReadView.as_view(), name='alert-read'),
      path("toggle-mute/", ToggleGlobalMuteView.as_view(), name="alerts-toggle-global-mute"),
]