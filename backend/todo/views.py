from django.contrib.messages import api
from django.shortcuts import render
from rest_framework.decorators import api_view
from .models import Todo
from .serializers import TodoSerializer
from rest_framework.response import Response


@api_view(["GET"])
def list_view(request):
    todos = Todo.objects.all()
    print(todos)
    serializers = TodoSerializer(todos, many=True)
    return Response(serializers.data)


@api_view(["POST"])
def post_view(request):
    serializer = TodoSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)


@api_view(["PUT", "PATCH"])
def update_view(request, pk):
    try:
        todo = Todo.objects.get(pk=pk)
        print(todo) 
        if request.method == "PUT":
            serializer = TodoSerializer(todo, data=request.data)
        elif request.method == "PATCH":
            serializer = TodoSerializer(todo, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
    except Todo.DoesNotExist:
        return Response({"error": "Todo not found"}, status=404)


@api_view(["DELETE"])
def delete_view(request, pk):
    try:
        todo = Todo.objects.get(pk=pk)
        print(todo)
        todo.delete()
        return Response({"message": "Todo deleted successfully"}, status=204)
    except Todo.DoesNotExist:
        return Response({"error": "Todo not found"}, status=404)
