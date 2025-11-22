"""
URL configuration for backend project.
"""

from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from institutions.views import ODNListView
from notifications.views import UrgentMessageListView

urlpatterns = [
    path('admin/', admin.site.urls),

    # Documents API
    path('api/documents/', include('documents.urls')),

    # Urgent Notifications API
    path('api/urgent-messages/', UrgentMessageListView.as_view(), name='urgent-messages'),
    path('api/', include('zfss_app.urls')),

    # Payroll API
    path('api/payroll/', include('payroll.urls')),

    #instytution API
    path("api/odn/", ODNListView.as_view(), name="odn-list"),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)