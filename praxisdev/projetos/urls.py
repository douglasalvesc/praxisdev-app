from django.urls import path
from .views import ListarProjetos, CriarProjeto, DetalhesProjeto, enviar_solucao, votar_solucao, ProjetoListAPIView, CategoriaListAPIView

urlpatterns = [
    # WEB
    path('', ListarProjetos.as_view(), name='listar-projetos'),
    path('novo/', CriarProjeto.as_view(), name='criar-projeto'),
    path('projeto/<int:pk>/', DetalhesProjeto.as_view(), name='detalhes-projeto'),
    path('projeto/<int:pk>/solucao/', enviar_solucao, name='enviar-solucao'),
    path('solucao/<int:pk>/votar/', votar_solucao, name='votar-solucao'),

    # API (Mobile)
    path('api/', ProjetoListAPIView.as_view(), name='api-projetos-list'),
    path('api/categorias/', CategoriaListAPIView.as_view(), name='api-categorias-list'),
]