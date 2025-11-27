from django.views.generic import ListView
from projetos.models import Projeto, Categoria, Tecnologia

class ListarProjetos(ListView):
    """
    View para listar e filtrar os projetos cadastrados.
    """
    model = Projeto
    context_object_name = 'lista_projetos'
    template_name = 'projetos/explorar_projetos.html'
    paginate_by = 6

    def get_queryset(self):
        queryset = Projeto.objects.select_related('categoria').prefetch_related('tecnologias').all()

        # Lógica de Filtro
        query_busca = self.request.GET.get('busca', '')
        query_categoria = self.request.GET.get('categoria', 'Todos')
        query_dificuldade = self.request.GET.get('dificuldade', 'Todos')

        if query_busca:
            queryset = queryset.filter(titulo__icontains=query_busca)
        
        if query_categoria != 'Todos':
            queryset = queryset.filter(categoria__nome=query_categoria)

        if query_dificuldade != 'Todos':
            queryset = queryset.filter(dificuldade=query_dificuldade)
            
        return queryset.order_by('-data_criacao')

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)

        context['categorias'] = Categoria.objects.all()
        context['dificuldades'] = Projeto.Dificuldade.choices
        context['filtro_ativo_categoria'] = self.request.GET.get('categoria', 'Todos')
        context['filtro_ativo_dificuldade'] = self.request.GET.get('dificuldade', 'Todos')
        context['filtro_ativo_busca'] = self.request.GET.get('busca', '')
        context['total_projetos'] = Projeto.objects.count()
        return context