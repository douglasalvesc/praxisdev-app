from django.test import TestCase
from django.contrib.auth import get_user_model
from .models import Categoria, Tecnologia, Projeto, Solucao

User = get_user_model()

class CategoriaModelTest(TestCase):
    def test_criar_categoria(self):
        """
        Testa se uma categoria pode ser criada e se a sua representação
        em string está correta.
        """
        categoria = Categoria.objects.create(nome='Desenvolvimento Web')
        self.assertEqual(categoria.nome, 'Desenvolvimento Web')
        self.assertEqual(str(categoria), 'Desenvolvimento Web')

class TecnologiaModelTest(TestCase):
    def test_criar_tecnologia(self):
        """
        Testa se uma tecnologia pode ser criada e se a sua representação
        em string está correta.
        """
        tecnologia = Tecnologia.objects.create(nome='Python')
        self.assertEqual(tecnologia.nome, 'Python')
        self.assertEqual(str(tecnologia), 'Python')

class ProjetoModelTest(TestCase):
    def setUp(self):
        """
        Configura os dados necessários para os testes do modelo Projeto.
        Cria um usuário, uma categoria e uma tecnologia.
        """
        self.user = User.objects.create_user(username='testuser', password='password')
        self.categoria = Categoria.objects.create(nome='Backend')
        self.tecnologia = Tecnologia.objects.create(nome='Django')

    def test_criar_projeto(self):
        """
        Testa a criação de um projeto com todos os campos obrigatórios
        e verifica se a sua representação em string está correta.
        """
        projeto = Projeto.objects.create(
            titulo='API de Blog',
            descricao='Uma API RESTful para um blog.',
            dificuldade=Projeto.Dificuldade.INTERMEDIARIO,
            categoria=self.categoria,
            criador=self.user
        )
        projeto.tecnologias.add(self.tecnologia)

        self.assertEqual(projeto.titulo, 'API de Blog')
        self.assertEqual(str(projeto), 'API de Blog')
        self.assertEqual(projeto.dificuldade, 'Intermediário')
        self.assertEqual(projeto.categoria.nome, 'Backend')
        self.assertEqual(projeto.criador.username, 'testuser')
        self.assertIn(self.tecnologia, projeto.tecnologias.all())

class SolucaoModelTest(TestCase):
    def setUp(self):
        """
        Configura os dados necessários para os testes do modelo Solucao.
        Cria dois usuários, uma categoria, uma tecnologia e um projeto.
        """
        self.user1 = User.objects.create_user(username='user1', password='password')
        self.user2 = User.objects.create_user(username='user2', password='password')
        self.categoria = Categoria.objects.create(nome='Data Science')
        self.tecnologia = Tecnologia.objects.create(nome='Pandas')
        self.projeto = Projeto.objects.create(
            titulo='Análise de Dados',
            descricao='Analisar dados de vendas.',
            dificuldade=Projeto.Dificuldade.INICIANTE,
            categoria=self.categoria,
            criador=self.user1
        )

    def test_criar_solucao(self):
        """
        Testa a criação de uma solução para um projeto e verifica
        sua representação em string.
        """
        solucao = Solucao.objects.create(
            projeto=self.projeto,
            usuario=self.user2,
            github_url='http://github.com/user2/solucao'
        )
        self.assertEqual(solucao.projeto.titulo, 'Análise de Dados')
        self.assertEqual(solucao.usuario.username, 'user2')
        self.assertEqual(solucao.github_url, 'http://github.com/user2/solucao')
        self.assertEqual(str(solucao), f"Solução de {self.user2} para {self.projeto}")

    def test_votos_solucao(self):
        """
        Testa a funcionalidade de votos em uma solução.
        """
        solucao = Solucao.objects.create(
            projeto=self.projeto,
            usuario=self.user2,
            github_url='http://github.com/user2/solucao'
        )
        self.assertEqual(solucao.total_votos(), 0)
        solucao.votos.add(self.user1)
        self.assertEqual(solucao.total_votos(), 1)
        solucao.votos.add(self.user2)
        self.assertEqual(solucao.total_votos(), 2)
        solucao.votos.remove(self.user1)
        self.assertEqual(solucao.total_votos(), 1)
