from rest_framework import routers
from django.urls import path, include
from .views import DelegationTypeViewSet, TransportRateViewSet, DelegationViewSet

router = routers.DefaultRouter()
router.register(r'types', DelegationTypeViewSet)
router.register(r'transport-rates', TransportRateViewSet)
router.register(r'', DelegationViewSet, basename='delegation')

urlpatterns = [
    path('', include(router.urls))
]
