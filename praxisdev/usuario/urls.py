from django.contrib import admin
from django.urls import path, include
from .views import CadastrarUsuario

urlpatterns = [
    path('cadastro/', CadastrarUsuario.as_view(), name='cadastro'),
]