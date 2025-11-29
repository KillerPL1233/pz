import logging

from .rss_sources import RSS_SOURCES
from .rss_client import fetch_rss_feed

logger = logging.getLogger(__name__)


def fetch_all_sources():
    total = 0

    for source, url in RSS_SOURCES.items():
        try:
            processed = fetch_rss_feed(url, source)
            total += processed
        except Exception as exc:
            logger.exception("Error fetching %s (%s): %s", source, url, exc)

    logger.info("Cron completed. Total processed: %s", total)
