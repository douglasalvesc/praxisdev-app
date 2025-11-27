from django.urls import path
from .views import (
    CustomLoginAPI, RegisterAPIView,
    CadastrarUsuario, Login
)

urlpatterns = [
    path('login/', Login.as_view(), name='login'),
    # path('logout/', Logout.as_view(), name='logout'),
    path('cadastro/', CadastrarUsuario.as_view(), name='cadastro'),
    path('api/login/', CustomLoginAPI.as_view(), name='api-login'), 
    path('api/cadastro/', RegisterAPIView.as_view(), name='api-cadastro'),
]