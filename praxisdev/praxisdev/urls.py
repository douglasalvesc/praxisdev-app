from django.contrib import admin
from django.urls import path, include
from .views import IndexView

urlpatterns = [
    path('admin/', admin.site.urls),
    
    path('', IndexView.as_view(), name='home'),
    path('login/', include('usuario.urls'), name='login'),
    path('auth/', include('usuario.urls'), name='cadastro'),
    path('projetos/', include('projetos.urls')),
]