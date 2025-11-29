from rest_framework.routers import DefaultRouter
from .views import FeedMessageViewSet

router = DefaultRouter()
router.register(r"messages", FeedMessageViewSet, basename="feed-messages")

urlpatterns = router.urls
