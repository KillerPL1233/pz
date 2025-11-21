from django.urls import path, include
from rest_framework import routers
from .views import WniosekViewSet, export_wnioski_csv

router = routers.DefaultRouter()
router.register(r'wnioski', WniosekViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('export/', export_wnioski_csv),
]