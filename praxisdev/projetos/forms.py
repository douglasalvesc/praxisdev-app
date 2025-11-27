from django import forms
from projetos.models import Projeto
from projetos.models import Solucao

class FormularioSolucao(forms.ModelForm):
    class Meta:
        model = Solucao
        fields = ['github_url']
        widgets = {
            'github_url': forms.URLInput(attrs={
                'class': 'form-control', 
                'placeholder': 'https://github.com/seu-usuario/seu-repo'
            })
        }

class FormularioProjeto(forms.ModelForm):
    class Meta:
        model = Projeto
        fields = ['titulo', 'categoria', 'dificuldade', 'tecnologias', 'imagem_capa', 'descricao', 'requisitos']
        widgets = {
            'titulo': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Ex: E-commerce com Django'}),
            'categoria': forms.Select(attrs={'class': 'form-select'}),
            'dificuldade': forms.Select(attrs={'class': 'form-select'}),
            'tecnologias': forms.SelectMultiple(attrs={'class': 'form-select', 'style': 'height: 100px;'}),
            'imagem_capa': forms.FileInput(attrs={'class': 'form-control'}),
            'descricao': forms.Textarea(attrs={'class': 'form-control', 'rows': 10, 'placeholder': 'Detalhe o projeto, use HTML se souber, ou descreva passo a passo...'}),
            'requisitos': forms.Textarea(attrs={'class': 'form-control', 'rows': 5, 'placeholder': 'Liste o que é necessário saber antes de começar...'}),
        }
        labels = {
            'imagem_capa': 'Imagem de Capa (Upload)',
            'tecnologias': 'Tecnologias Usadas (Segure Ctrl para selecionar várias)'
        }