from rest_framework.routers import DefaultRouter
from .views import AllowanceTypeViewSet, DeductionRuleViewSet, PayslipViewSet

router = DefaultRouter()
router.register(r'allowances', AllowanceTypeViewSet)
router.register(r'deductions', DeductionRuleViewSet)
router.register(r'payslips', PayslipViewSet)

urlpatterns = router.urls
