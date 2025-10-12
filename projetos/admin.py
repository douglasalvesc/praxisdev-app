from django.contrib import admin
from projetos.models import Projeto, Categoria, Tecnologia

@admin.register(Categoria)
class CategoriaAdmin(admin.ModelAdmin):
    list_display = ('nome',)

@admin.register(Tecnologia)
class TecnologiaAdmin(admin.ModelAdmin):
    list_display = ('nome',)

@admin.register(Projeto)
class ProjetoAdmin(admin.ModelAdmin):
    list_display = ('titulo', 'categoria', 'dificuldade', 'criador', 'data_criacao')
    list_filter = ('dificuldade', 'categoria', 'tecnologias')
    search_fields = ('titulo', 'descricao')
    filter_horizontal = ('tecnologias',)