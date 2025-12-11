from django.urls import path
from .views import (
    CategoryListAPI,
    DocumentListAPI,
    DocumentDetailAPI,
    DocumentCompareExportAPI,
)

urlpatterns = [
    path('categories/', CategoryListAPI.as_view(), name='category-list-api'),
    path('all/', DocumentListAPI.as_view(), name='document-list-api'),

    # >>> najpierw compare-export (ważne!)
    path('compare-export/', DocumentCompareExportAPI.as_view(), name='document-compare-export'),

    # >>> na końcu dynamiczny slug
    path('<slug:slug>/', DocumentDetailAPI.as_view(), name='document-detail-api'),
]