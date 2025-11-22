"""
URL configuration for backend project.
"""
from events.views import EventListView
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

from notifications.views import UrgentMessageListView

urlpatterns = [
    path('admin/', admin.site.urls),

    # Documents API
    path('api/documents/', include('documents.urls')),
    
    # Events API (dla kalendarza)
    path('api/events/', EventListView.as_view(), name='events-list'),

    # Urgent Notifications API
    path('api/urgent-messages/', UrgentMessageListView.as_view(), name='urgent-messages'),
    path('api/', include('zfss_app.urls')),

    # Payroll API
    path('api/payroll/', include('payroll.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)