from django.contrib import admin
from django.urls import path, include
from .views import CadastrarUsuario, Login
from .views import CustomLoginAPI, RegisterAPIView

urlpatterns = [
    path('login/', Login.as_view(), name='login'),
    path('token/', CustomLoginAPI.as_view(), name='api_login'),
    path('cadastro/', RegisterAPIView.as_view(), name='api_cadastro'),
]