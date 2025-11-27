from django.urls import path
from django.contrib.auth.views import LogoutView
from .views import (
    CustomLoginAPI, RegisterAPIView,
    CadastrarUsuario, Login, LogoutAPIView
)

urlpatterns = [
    path('login/', Login.as_view(), name='login'),
    path('logout/', LogoutView.as_view(next_page='login'), name='logout'),
    path('cadastro/', CadastrarUsuario.as_view(), name='cadastro'),
    path('api/login/', CustomLoginAPI.as_view(), name='api-login'), 
    path('api/cadastro/', RegisterAPIView.as_view(), name='api-cadastro'),
    path('api/logout/', LogoutAPIView.as_view(), name='api_logout'),
]