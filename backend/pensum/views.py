from django.http import HttpResponse
from rest_framework import generics
from rest_framework.response import Response
from rest_framework.views import APIView

import csv
from reportlab.pdfgen import canvas
from io import BytesIO

from .models import Teacher, Position, Subject, PensumRule, MergedClass
from .serializers import (
    TeacherSerializer,
    PositionSerializer,
    SubjectSerializer,
    PensumRuleSerializer,
    MergedClassSerializer
)


def test_endpoint(request):
    return HttpResponse("Pensum działa!")


class TeacherCreateView(generics.CreateAPIView):
    queryset = Teacher.objects.all()
    serializer_class = TeacherSerializer


class PositionCreateView(generics.CreateAPIView):
    queryset = Position.objects.all()
    serializer_class = PositionSerializer


class SubjectCreateView(generics.CreateAPIView):
    queryset = Subject.objects.all()
    serializer_class = SubjectSerializer


class PensumRuleCreateView(generics.CreateAPIView):
    queryset = PensumRule.objects.all()
    serializer_class = PensumRuleSerializer


class MergedClassCreateView(generics.CreateAPIView):
    queryset = MergedClass.objects.all()
    serializer_class = MergedClassSerializer


class PensumCalculateView(APIView):
    def get(self, request, teacher_id):
        try:
            teacher = Teacher.objects.get(id=teacher_id)
        except Teacher.DoesNotExist:
            return Response({"error": "Teacher not found"}, status=404)

        # pobieramy pierwszą regułę pensum
        rule = PensumRule.objects.first()
        if not rule:
            return Response({"error": "No pensum rule defined"}, status=400)

        # sumowanie godzin z klas łączonych
        merged_ids = request.GET.getlist("merged_ids")
        merged_hours = sum(
            mc.hours for mc in MergedClass.objects.filter(id__in=merged_ids)
        ) if merged_ids else 0

        # uproszczenie: każdy przedmiot = 1h
        subject_hours = teacher.subjects.count()

        total_hours = subject_hours + merged_hours
        difference = total_hours - rule.required_hours

        if difference < 0:
            status = f"underload ({difference})"
        elif difference > 0:
            status = f"overload (+{difference})"
        else:
            status = "exact"

        return Response({
            "teacher": teacher.name,
            "required_hours": rule.required_hours,
            "actual_hours": total_hours,
            "difference": difference,
            "status": status
        })


class PensumExportCSV(APIView):
    def get(self, request, teacher_id):
        calculate_view = PensumCalculateView()
        result = calculate_view.get(request, teacher_id).data

        filename = f"pensum_{teacher_id}.csv"

        response = HttpResponse(content_type="text/csv")
        response["Content-Disposition"] = f'attachment; filename="{filename}"'

        writer = csv.writer(response, delimiter=";")
        writer.writerow(["teacher", "required_hours", "actual_hours", "difference", "status"])
        writer.writerow([
            result["teacher"],
            result["required_hours"],
            result["actual_hours"],
            result["difference"],
            result["status"]
        ])

        return response


class PensumExportPDF(APIView):
    def get(self, request, teacher_id):
        calculate_view = PensumCalculateView()
        result = calculate_view.get(request, teacher_id).data

        buffer = BytesIO()
        pdf = canvas.Canvas(buffer)

        pdf.drawString(100, 800, "Podsumowanie pensum")
        pdf.drawString(100, 770, f"Nauczyciel: {result['teacher']}")
        pdf.drawString(100, 750, f"Wymagane godziny: {result['required_hours']}")
        pdf.drawString(100, 730, f"Zrealizowane godziny: {result['actual_hours']}")
        pdf.drawString(100, 710, f"Różnica: {result['difference']}")
        pdf.drawString(100, 690, f"Status: {result['status']}")

        pdf.showPage()
        pdf.save()

        buffer.seek(0)
        response = HttpResponse(buffer, content_type="application/pdf")
        response["Content-Disposition"] = f'attachment; filename="pensum_{teacher_id}.pdf"'

        return response
