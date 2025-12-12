# document/urls.py
from django.urls import path
from .views import *

urlpatterns = [
    path('categories/', CategoryListAPI.as_view(), name='category-list-api'),
    path('all/', DocumentListAPI.as_view(), name='document-list-api'),
    path('filter/', FilterDocumentsBySubjectAPI.as_view(), name='documents-filter-api'),
    path('compare/', CompareDocumentsAPI.as_view(), name='document-compare-api'),
    path('<slug:slug>/versions/', DocumentVersionsAPI.as_view(), name='document-versions-api'),
    path('<slug:slug>/', DocumentDetailAPI.as_view(), name='document-detail-api'),
    

]
