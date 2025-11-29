import logging
from datetime import datetime
import feedparser
from django.utils.timezone import make_aware

from .models import FeedMessage

logger = logging.getLogger(__name__)


def _get_published(entry):
    """
    Pobiera datę publikacji z wpisu RSS.
    Jeśli nie ma daty, zwraca aktualny czas.
    """
    try:
        if hasattr(entry, "published_parsed") and entry.published_parsed:
            dt = datetime(*entry.published_parsed[:6])
            return make_aware(dt)
    except Exception:
        pass

    return make_aware(datetime.now())


def fetch_rss_feed(url: str, source: str) -> int:
    """
    Pobiera wpisy RSS z jednego źródła i zapisuje je do bazy.
    Zwraca liczbę przetworzonych rekordów.
    """
    logger.info("Fetching RSS feed: %s (%s)", url, source)

    feed = feedparser.parse(url)

    if feed.bozo:
        logger.error("RSS parsing error for %s: %s", url, feed.bozo_exception)
        return 0

    count = 0

    for entry in feed.entries:
        try:
            link = getattr(entry, "link", "").strip()
            if not link:
                continue

            title = getattr(entry, "title", "").strip() or "(brak tytułu)"
            summary = getattr(entry, "summary", "")
            published_at = _get_published(entry)

            # update_or_create = brak duplikatów + aktualizacje
            FeedMessage.objects.update_or_create(
                url=link,
                defaults={
                    "title": title,
                    "content": summary,
                    "source": source,
                    "published_at": published_at,
                },
            )

            count += 1

        except Exception as exc:
            logger.exception("Error processing RSS entry from %s: %s", source, exc)

    logger.info("Processed %s entries from %s", count, source)
    return count
