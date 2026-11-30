from .views import *
from django.urls import path

app_name = "todo_app"

urlpatterns = [
    path("todos/", list_view, name="list_view"),
    path("todos/post/", post_view, name="post_view"),
    path("todos/update/<int:pk>/", update_view, name="update_view"),
    path("todos/delete/<int:pk>/", delete_view, name="delete_view"),
]
