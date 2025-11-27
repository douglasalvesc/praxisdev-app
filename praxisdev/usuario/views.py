from django.shortcuts import render, redirect
from django.contrib.auth.views import LoginView
from django.views.generic import CreateView
from .forms import CadastroForm, LoginForm
from django.urls import reverse_lazy
from django.contrib.auth import login
from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAuthenticated
from .serializers import UserSerializer
from django.contrib.auth.models import User
from rest_framework.authtoken.views import ObtainAuthToken
from rest_framework.authtoken.models import Token
from rest_framework.response import Response
from rest_framework.views import APIView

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

class RegisterAPIView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (AllowAny,)
    serializer_class = UserSerializer

class CustomLoginAPI(ObtainAuthToken):
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data,
                                           context={'request': request})
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        
        token, created = Token.objects.get_or_create(user=user)
        
        return Response({
            'token': token.key,
            'user_id': user.pk,
            'username': user.username,
            'email': user.email
        })

class LogoutAPIView(APIView):
    permission_classes = (IsAuthenticated,)

    def post(self, request):
        # Apaga o token do usuário que fez a requisição
        request.user.auth_token.delete()
        return Response(status=status.HTTP_200_OK)