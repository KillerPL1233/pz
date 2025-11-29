from rest_framework import generics, viewsets, permissions
from .models import UrgentMessage, Communication
from .serializers import UrgentMessageSerializer, CommunicationSerializer
from django.http import HttpResponse
from django.template.loader import render_to_string
from xhtml2pdf import pisa


def communication_pdf(request, pk):
    comm = Communication.objects.get(id=pk)
    html = render_to_string("pdf_communication.html", {"c": comm})

    response = HttpResponse(content_type='application/pdf')
    response['Content-Disposition'] = f'attachment; filename="komunikat_{pk}.pdf"'

    # Konwertujemy HTML do PDF
    pisa_status = pisa.CreatePDF(html, dest=response)
    if pisa_status.err:
        return HttpResponse("Wystąpił błąd podczas generowania PDF", status=500)

    return response

class UrgentMessageListView(generics.ListAPIView):
    serializer_class = UrgentMessageSerializer

    def get_queryset(self):
        return UrgentMessage.objects.filter(urgent=True).order_by('-created_at')[:20]
    
class IsAdminOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_staff)


class CommunicationViewSet(viewsets.ModelViewSet):
    
    queryset = Communication.objects.all()
    serializer_class = CommunicationSerializer
    permission_classes = [IsAdminOrReadOnly]

    def get_queryset(self):
        qs = super().get_queryset()

        status_param = self.request.query_params.get("status")

        if status_param:
            return qs.filter(status=status_param)

        return qs.filter(status="APPROVED")
    
