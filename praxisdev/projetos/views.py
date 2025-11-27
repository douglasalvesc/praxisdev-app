from django.views.generic import ListView, CreateView, DetailView
from django.contrib.auth.mixins import LoginRequiredMixin
from django.urls import reverse_lazy
from projetos.models import Projeto, Categoria, Tecnologia
from .forms import FormularioProjeto,FormularioSolucao
from .models import Solucao
from rest_framework import generics, filters
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from .serializers import ProjetoSerializer, CategoriaSerializer
from django.shortcuts import get_object_or_404, redirect
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required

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
    
class CriarProjeto(LoginRequiredMixin, CreateView):
    model = Projeto
    form_class = FormularioProjeto
    template_name = 'projetos/criar_projeto.html'
    success_url = reverse_lazy('listar-projetos')

    def form_valid(self, form):
        form.instance.criador = self.request.user
        return super().form_valid(form)

class DetalhesProjeto(DetailView):
    model = Projeto
    template_name = 'projetos/detalhes_projeto.html'
    context_object_name = 'projeto'
    
class DetalhesProjeto(DetailView):
    model = Projeto
    template_name = 'projetos/detalhes_projeto.html'
    context_object_name = 'projeto'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        # Passa o formulário vazio para o modal
        context['form_solucao'] = FormularioSolucao()
        # Passa as soluções já enviadas (ordenadas por data ou votos)
        context['solucoes'] = self.object.solucoes.all().order_by('-data_envio')
        return context

@login_required
def enviar_solucao(request, pk):
    projeto = get_object_or_404(Projeto, pk=pk)
    if request.method == 'POST':
        form = FormularioSolucao(request.POST)
        if form.is_valid():
            solucao = form.save(commit=False)
            solucao.projeto = projeto
            solucao.usuario = request.user
            solucao.save()
            return redirect('detalhes-projeto', pk=pk)
    return redirect('detalhes-projeto', pk=pk)

@login_required
def votar_solucao(request, pk):
    # View para AJAX
    if request.method == 'POST':
        solucao = get_object_or_404(Solucao, pk=pk)
        if request.user in solucao.votos.all():
            solucao.votos.remove(request.user)
            votou = False
        else:
            solucao.votos.add(request.user)
            votou = True
        
        return JsonResponse({
            'total_votos': solucao.total_votos(),
            'votou': votou
        })
    return JsonResponse({'erro': 'Método não permitido'}, status=400)


# Views para API
class ProjetoListAPIView(generics.ListAPIView):
    serializer_class = ProjetoSerializer
    permission_classes = (IsAuthenticated,)
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    search_fields = ['titulo', 'descricao', 'tecnologias__nome']
    filterset_fields = ['dificuldade', 'categoria__nome']

    def get_queryset(self):
        # Lógica para obter os projetos
        return Projeto.objects.all()

class CategoriaListAPIView(generics.ListAPIView):
    # Útil para preencher os filtros no mobile
    queryset = Categoria.objects.all()
    serializer_class = CategoriaSerializer