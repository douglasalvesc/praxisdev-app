from django.shortcuts import render, redirect
from django.contrib.auth.views import LoginView
from django.views.generic import ListView, UpdateView, CreateView, DeleteView, TemplateView
from .forms import CadastroForm
from django.urls import reverse_lazy
from .forms import LoginForm
from django.contrib.auth import login

class Login(LoginView):
    def get(self, request):
        if request.user.is_authenticated:
            return redirect('listar-projetos')
        
        form = LoginForm()
        return render(request, 'autenticacao/login.html', {'form': form})

    def post(self, request):
        form = LoginForm(request, data=request.POST)

        if form.is_valid():
            user = form.get_user()
            login(request, user)
            return redirect('listar-projetos')
        
        messages.error(request, 'Usuário ou senha inválidos.') 
        return render(request, 'autenticacao/login.html', {'form': form})

class CadastrarUsuario(CreateView):
    form_class = CadastroForm
    template_name = 'autenticacao/cadastro.html'
    success_url = reverse_lazy('login')

