from django.urls import path
from .views import *

urlpatterns = [
    path('categories/', CategoryListAPI.as_view(), name='category-list-api'),
    path('all/', DocumentListAPI.as_view(), name='document-list-api'),

    # musi być przed <slug:slug> (żeby nie wpadło jako slug)
    path('compare-export/', DocumentCompareExportAPI.as_view(), name='document-compare-export'),

    path('filter/', FilterDocumentsBySubjectAPI.as_view(), name='documents-filter-api'),

    path('compare/', CompareDocumentsAPI.as_view(), name='document-compare-api'),
    path('<slug:slug>/versions/', DocumentVersionsAPI.as_view(), name='document-versions-api'),

    # na końcu dynamiczny slug
    path('<slug:slug>/', DocumentDetailAPI.as_view(), name='document-detail-api'),
]

