from rest_framework import routers
from django.urls import path, include
from .views import AllowanceTypeViewSet, DeductionRuleViewSet, PayslipViewSet, OvertimeRateViewSet, OvertimeRequestViewSet, calculate_overtime_value


router = routers.DefaultRouter()
router.register(r'allowances', AllowanceTypeViewSet)
router.register(r'deductions', DeductionRuleViewSet)
router.register(r'payslips', PayslipViewSet)
router.register(r'overtimerates', OvertimeRateViewSet)
router.register(r'overtimerequests', OvertimeRequestViewSet)

urlpatterns = [
    path('',include(router.urls)),
    path('calculate/', calculate_overtime_value, name='calculate_overtime'),

]
