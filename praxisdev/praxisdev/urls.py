from django.contrib import admin
from django.urls import path, include
from .views import IndexView
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    
    path('', IndexView.as_view(), name='home'),
    path('auth/', include('usuario.urls')),
    path('projetos/', include('projetos.urls')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)