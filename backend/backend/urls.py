"""
URL configuration for backend project.
"""

from django.contrib import admin
from django.urls import path, include
<<<<<<< HEAD

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('zfss_app.urls')),
=======
from django.conf import settings
from django.conf.urls.static import static

from notifications.views import UrgentMessageListView

urlpatterns = [
    path('admin/', admin.site.urls),

    # Documents API
    path('api/documents/', include('documents.urls')),

    # Urgent Notifications API
    path('api/urgent-messages/', UrgentMessageListView.as_view(), name='urgent-messages'),
>>>>>>> a8a225c8038e51ca1d2b4d93abb2ce63fda48182
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)