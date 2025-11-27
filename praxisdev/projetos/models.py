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
    descricao = models.TextField(verbose_name="Descrição do Projeto")
    requisitos = models.TextField(blank=True, null=True, verbose_name="Requisitos do Projeto")
    dificuldade = models.CharField(max_length=20, choices=Dificuldade.choices, default=Dificuldade.INICIANTE)
    categoria = models.ForeignKey(Categoria, on_delete=models.PROTECT, related_name='projetos')
    tecnologias = models.ManyToManyField(Tecnologia, related_name='projetos')
    imagem_capa = models.ImageField(upload_to='projetos/capas/', blank=True, null=True)
    classe_css_imagem = models.CharField(max_length=50, default='gradient-emerald-teal')
    criador = models.ForeignKey(get_user_model(), on_delete=models.CASCADE, related_name='projetos_criados')
    data_criacao = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.titulo
    
class Solucao(models.Model):
    projeto = models.ForeignKey(Projeto, on_delete=models.CASCADE, related_name='solucoes')
    usuario = models.ForeignKey(get_user_model(), on_delete=models.CASCADE, related_name='solucoes_enviadas')
    github_url = models.URLField(verbose_name="Link do Repositório (GitHub)")
    data_envio = models.DateTimeField(auto_now_add=True)
    votos = models.ManyToManyField(get_user_model(), related_name='votos_solucoes', blank=True)

    class Meta:
        ordering = ['-data_envio']

    def total_votos(self):
        return self.votos.count()

    def __str__(self):
        return f"Solução de {self.usuario} para {self.projeto}"