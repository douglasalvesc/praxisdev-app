from django.shortcuts import render
from django.contrib.auth.views import LoginView
from django.views.generic import ListView, UpdateView, CreateView, DeleteView, TemplateView
from .forms import CadastroForm
from django.urls import reverse_lazy
from .forms import LoginForm

class Login(LoginView):
    template_name = 'autenticacao/login.html'
    authentication_form = LoginForm
    redirect_authenticated_user = True

class CadastrarUsuario(CreateView):
    form_class = CadastroForm
    template_name = 'autenticacao/cadastro.html'
    success_url = reverse_lazy('login')

