"""
URL configuration for backend project.
"""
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
    path("api/odn/", include('institutions.urls')),
<<<<<<< HEAD
    path("api/events/rss/", include("events.api_urls")),
=======
    path("api/notifications/", include("notifications.urls")),
>>>>>>> 0fa88d98fd4466db81d128fdcbd02a70c5b8f46e

]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)