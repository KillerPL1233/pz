from django.urls import path
from .views import (
    CategoryListAPI,
    DocumentListAPI,
    DocumentDetailAPI,
    DocumentCompareExportAPI,
    CompareDocumentsAPI,
    DocumentVersionsAPI,
)

urlpatterns = [
    path('categories/', CategoryListAPI.as_view(), name='category-list-api'),
    path('all/', DocumentListAPI.as_view(), name='document-list-api'),

    # >>> najpierw compare-export (ważne!)
    path('compare-export/', DocumentCompareExportAPI.as_view(), name='document-compare-export'),
    path('compare/', CompareDocumentsAPI.as_view(), name='document-compare-api'),
    path('<slug:slug>/versions/', DocumentVersionsAPI.as_view(), name='document-versions-api'),

    # >>> na końcu dynamiczny slug
    path('<slug:slug>/', DocumentDetailAPI.as_view(), name='document-detail-api'),
]
