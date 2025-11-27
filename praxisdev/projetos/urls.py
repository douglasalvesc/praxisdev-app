from django.urls import path
from .views import (
    ListarProjetos,        
    ProjetoListAPIView,     
    CategoriaListAPIView    
)

urlpatterns = [
    path('', ListarProjetos.as_view(), name='listar-projetos'),
    path('api/', ProjetoListAPIView.as_view(), name='api-projetos-list'),
    path('api/categorias/', CategoriaListAPIView.as_view(), name='api-categorias-list'),
]