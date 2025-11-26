from django.shortcuts import render
from django.views import View
from django.http import HttpResponse
from django.views.generic import TemplateView

class IndexView(TemplateView):
    template_name = "autenticacao/index.html"