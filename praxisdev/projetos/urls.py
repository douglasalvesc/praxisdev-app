from django.urls import path
from .views import (ListarProjetos, CriarProjeto, DetalhesProjeto, enviar_solucao, votar_solucao, ProjetoListAPIView, 
CategoriaListAPIView, ProjetoCreateAPIView, ProjetoDetailAPIView, SolucaoCreateAPIView, TecnologiaListAPIView, MeusProjetosAPIView, MeusProjetos, ProjetoUpdateView, ProjetoDeleteView)

urlpatterns = [
    # WEB
    path('', ListarProjetos.as_view(), name='listar-projetos'),
    path('novo/', CriarProjeto.as_view(), name='criar-projeto'),
    path('meus-projetos/', MeusProjetos.as_view(), name='meus-projetos'),
    path('projeto/<int:pk>/', DetalhesProjeto.as_view(), name='detalhes-projeto'),
    path('projeto/<int:pk>/editar/', ProjetoUpdateView.as_view(), name='editar-projeto'),
    path('projeto/<int:pk>/excluir/', ProjetoDeleteView.as_view(), name='excluir-projeto'),
    path('projeto/<int:pk>/solucao/', enviar_solucao, name='enviar-solucao'),
    path('solucao/<int:pk>/votar/', votar_solucao, name='votar-solucao'),

    # API (Mobile)
    path('api/', ProjetoListAPIView.as_view(), name='api-projetos-list'),
    path('api/categorias/', CategoriaListAPIView.as_view(), name='api-categorias-list'),
    path('api/novo/', ProjetoCreateAPIView.as_view(), name='api-projeto-create'),
    path('api/projeto/<int:pk>/', ProjetoDetailAPIView.as_view(), name='api-projeto-detail'),
    path('api/projeto/<int:pk>/solucao/', SolucaoCreateAPIView.as_view(), name='api-solucao-create'),
    path('api/tecnologias/', TecnologiaListAPIView.as_view(), name='api-tecnologias-list'),
    path('api/meus-projetos/', MeusProjetosAPIView.as_view(), name='api-meus-projetos'),
]