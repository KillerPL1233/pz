from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

from notifications.views import UrgentMessageListView

urlpatterns = [
    path('admin/', admin.site.urls),

    # Documents API
    path('api/documents/', include('documents.urls')),
    path('api/events/', include('events.urls')),
    path('api/urgent-messages/', UrgentMessageListView.as_view(), name='urgent-messages'),
    path('api/', include('zfss_app.urls')),
    path("message-categories/", include("message_categories.urls")),
    path('api/payroll/', include('payroll.urls')),
    path('api/delegations/', include('delegations.urls')),
    path("api/", include("notifications.urls")),
    path("api/odn/", include('institutions.urls')),
    path("api/events/rss/", include("events.api_urls")),
    path("api/notifications/", include("notifications.urls")),
    path('api/alerts/', include('alerts.urls')),
    path('api/zfss/', include('zfss_app.urls')),

    # 🔥 DODAJEMY PENSUM API XDDDDDDDDDDDDDDD
    path("api/pensum/", include("pensum.urls")),
]

# Obsługa plików statycznych w dev mode
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

