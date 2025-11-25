from django.urls import path
from .views import ListarProjetos

urlpatterns = [
    path('', ListarProjetos.as_view(), name='listar-projetos'),
]