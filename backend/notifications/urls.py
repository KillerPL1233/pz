from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import *
router = DefaultRouter()
router.register("communications", CommunicationViewSet, basename="communications")

urlpatterns = [
    path("", include(router.urls)),
     path("communications/<int:pk>/pdf/", communication_pdf, name="communication-pdf"),
]
