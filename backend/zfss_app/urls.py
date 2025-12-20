from django.urls import path, include
from rest_framework import routers
from .views import (
    WniosekViewSet,
    zloz_wniosek,
    export_wnioski_csv,
    export_zfss_csv,
    calculate_zfss,
)

router = routers.DefaultRouter()
router.register(r'wnioski', WniosekViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('nowy/', zloz_wniosek, name='zloz-wniosek'),

    # Eksporty
    path('export/', export_wnioski_csv, name='zfss-export-all'),
    path('export/zfss/', export_zfss_csv, name='zfss-export'),

    # Kalkulator ZFŚS
    path('calculate/', calculate_zfss, name='zfss-calculate'),
]
