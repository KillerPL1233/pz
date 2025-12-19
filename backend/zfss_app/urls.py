from django.urls import path, include
from rest_framework import routers
from .views import WniosekViewSet, zloz_wniosek, export_wnioski_csv, calculate_zfss

router = routers.DefaultRouter()
router.register(r'wnioski', WniosekViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('nowy/', zloz_wniosek, name='zloz-wniosek'),
    path('export/', export_wnioski_csv),
    path('calculate/', calculate_zfss, name='zfss-calculate'),
]