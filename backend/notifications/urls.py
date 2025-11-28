from django.urls import path

from . import views_board

urlpatterns = [
    path(
        "notifications-board/notices/",
        views_board.create_board_notice,
        name="board_create_notice",
    ),
    path(
        "notifications-board/notices/<int:pk>/pin/",
        views_board.pin_board_notice,
        name="board_pin_notice",
    ),
    path(
        "notifications-board/notices/<int:pk>/unpin/",
        views_board.unpin_board_notice,
        name="board_unpin_notice",
    ),
    path(
        "notifications-board/pinned/",
        views_board.list_pinned_notices,
        name="board_list_pinned",
    ),
    path(
        "notifications-board/notices/list/",
        views_board.list_board_notices,
        name="board_list_notices",
    ),

]
