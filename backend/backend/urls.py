"""
URL configuration for backend project.
"""

from django.contrib import admin
from django.urls import path, include

from notifications.views import UrgentMessageListView


urlpatterns = [
    path('admin/', admin.site.urls),

    # API dla pilnych komunikatów
    path('api/urgent-messages/', UrgentMessageListView.as_view(), name='urgent-messages'),

    # API innych aplikacji
    path('api/', include('zfss_app.urls')),
    path('api/documents/', include('documents.urls')),
    path('api/notifications/', include('notifications.urls')),
    path('api/', include('payroll.urls')),

    # DRF browsable API auth
    path('api-auth/', include('rest_framework.urls')),
]
