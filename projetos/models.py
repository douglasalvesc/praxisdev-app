from django.db import models
from django.contrib.auth import get_user_model

class Categoria(models.Model):
    nome = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.nome

class Tecnologia(models.Model):
    nome = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.nome

class Projeto(models.Model):
    class Dificuldade(models.TextChoices):
        INICIANTE = 'Iniciante', 'Iniciante'
        INTERMEDIARIO = 'Intermediário', 'Intermediário'
        AVANCADO = 'Avançado', 'Avançado'

    titulo = models.CharField(max_length=100)
    descricao = models.TextField()
    dificuldade = models.CharField(max_length=20, choices=Dificuldade.choices, default=Dificuldade.INICIANTE)
    categoria = models.ForeignKey(Categoria, on_delete=models.PROTECT, related_name='projetos')
    tecnologias = models.ManyToManyField(Tecnologia, related_name='projetos')
    etapas = models.PositiveIntegerField(default=5)
    classe_css_imagem = models.CharField(max_length=50, default='gradient-emerald-teal')
    criador = models.ForeignKey(get_user_model(), on_delete=models.CASCADE, related_name='projetos_criados')
    data_criacao = models.DateTimeField(auto_now_add=True)
    # participantes = models.PositiveIntegerField(default=0)
    # rating = models.DecimalField(max_digits=2, decimal_places=1, default=4.5)

    def __str__(self):
        return self.titulo