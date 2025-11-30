import json
from django.contrib.auth.decorators import login_required
from django.http import JsonResponse, HttpRequest
from django.utils import timezone
from django.views.decorators.http import require_http_methods

from .models import BoardCommunication
from .board_pdf import generate_board_pdf

@login_required
@require_http_methods(["POST"])
def create_board_notice(request: HttpRequest) -> JsonResponse:
    try:
        data = json.loads(request.body.decode("utf-8"))
    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid JSON"}, status=400)

    title = (data.get("title") or "").strip()
    content = (data.get("content") or "").strip()
    source_url = (data.get("source_url") or "").strip()

    if not title or not content or not source_url:
        return JsonResponse(
            {"error": "title, content i source_url są wymagane"},
            status=400,
        )

    instance = BoardCommunication.objects.create(
        title=title,
        content=content,
        source_url=source_url,
    )

    return JsonResponse(
        {
            "id": instance.id,
            "title": instance.title,
            "content": instance.content,
            "source_url": instance.source_url,
            "is_pinned": instance.is_pinned,
            "pdf_url": instance.pdf_file.url if instance.pdf_file else None,
        },
        status=201,
    )


@login_required
@require_http_methods(["POST"])
def pin_board_notice(request: HttpRequest, pk: int) -> JsonResponse:
    try:
        instance = BoardCommunication.objects.get(pk=pk)
    except BoardCommunication.DoesNotExist:
        return JsonResponse({"error": "Komunikat nie istnieje"}, status=404)

    instance.is_pinned = True
    instance.pinned_at = timezone.now()
    instance.pinned_by = request.user
    instance.save(update_fields=["is_pinned", "pinned_at", "pinned_by"])

    if not instance.pdf_file:
        generate_board_pdf(instance)

    return JsonResponse(
        {
            "id": instance.id,
            "title": instance.title,
            "is_pinned": instance.is_pinned,
            "pinned_at": instance.pinned_at.isoformat() if instance.pinned_at else None,
            "pdf_url": instance.pdf_file.url if instance.pdf_file else None,
            "source_url": instance.source_url,
        }
    )

@login_required
@require_http_methods(["POST"])
def unpin_board_notice(request: HttpRequest, pk: int) -> JsonResponse:
    try:
        instance = BoardCommunication.objects.get(pk=pk)
    except BoardCommunication.DoesNotExist:
        return JsonResponse({"error": "Komunikat nie istnieje"}, status=404)

    instance.is_pinned = False
    instance.pinned_at = None
    instance.save(update_fields=["is_pinned", "pinned_at"])

    return JsonResponse(
        {
            "id": instance.id,
            "title": instance.title,
            "is_pinned": instance.is_pinned,
            "pinned_at": None,
            "pdf_url": instance.pdf_file.url if instance.pdf_file else None,
            "source_url": instance.source_url,
        }
    )

@require_http_methods(["GET"])
def list_pinned_notices(request: HttpRequest) -> JsonResponse:
    qs = BoardCommunication.objects.filter(is_pinned=True).order_by("-pinned_at")

    items = []
    for obj in qs:
        items.append(
            {
                "id": obj.id,
                "title": obj.title,
                # krótki opis – pierwsze np. 150 znaków
                "excerpt": (obj.content[:147] + "...") if len(obj.content) > 150 else obj.content,
                "source_url": obj.source_url,
                "pdf_url": obj.pdf_file.url if obj.pdf_file else None,
                "pinned_at": obj.pinned_at.isoformat() if obj.pinned_at else None,
            }
        )

    return JsonResponse({"items": items})


@require_http_methods(["GET"])
def list_board_notices(request: HttpRequest) -> JsonResponse:
    qs = BoardCommunication.objects.all().order_by("-created_at")

    items = []
    for obj in qs:
        items.append(
            {
                "id": obj.id,
                "title": obj.title,
                "content": obj.content,
                "source_url": obj.source_url,
                "is_pinned": obj.is_pinned,
                "pinned_at": obj.pinned_at.isoformat() if obj.pinned_at else None,
                "pdf_url": obj.pdf_file.url if obj.pdf_file else None,
            }
        )

    return JsonResponse({"items": items})
