from django.contrib import admin
from django.urls import path, include
from .views import CadastrarUsuario, Login

urlpatterns = [
    path('login/', Login.as_view(), name='login'),
    path('cadastro/', CadastrarUsuario.as_view(), name='cadastro'),
]