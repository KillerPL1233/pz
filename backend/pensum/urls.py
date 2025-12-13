from django.urls import path
from . import views

urlpatterns = [
    path("", views.test_endpoint, name="test_endpoint"),
    path("teacher/create/", views.TeacherCreateView.as_view(), name="teacher-create"),
    path("position/create/", views.PositionCreateView.as_view()),
    path("subject/create/", views.SubjectCreateView.as_view()),
    path("rule/create/", views.PensumRuleCreateView.as_view()),  

    path("merged/create/", views.MergedClassCreateView.as_view()),
path("calculate/<int:teacher_id>/", views.PensumCalculateView.as_view()),
path("export/csv/<int:teacher_id>/", views.PensumExportCSV.as_view()),
path("export/pdf/<int:teacher_id>/", views.PensumExportPDF.as_view()),

]

