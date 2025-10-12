from django.forms import ModelForm
from projetos.models import Projeto

class FormularioProjeto(ModelForm):
    """
    Formulário para o model Projeto
    """
    class Meta:
        model = Projeto
        exclude = ['criador']