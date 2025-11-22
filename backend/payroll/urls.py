from rest_framework import routers
from django.urls import path, include
from .views import AllowanceTypeViewSet, DeductionRuleViewSet, PayslipViewSet

router = routers.DefaultRouter()
router.register(r'allowances', AllowanceTypeViewSet)
router.register(r'deductions', DeductionRuleViewSet)
router.register(r'payslips', PayslipViewSet)

urlpatterns = [
    path('',include(router.urls))
]
