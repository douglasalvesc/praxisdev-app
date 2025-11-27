from rest_framework import serializers
from .models import Projeto, Categoria, Tecnologia

class CategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categoria
        fields = ['id', 'nome']

class TecnologiaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tecnologia
        fields = ['id', 'nome']

class ProjetoSerializer(serializers.ModelSerializer):
    # Nested serializers para trazer os nomes em vez de apenas IDs
    categoria = CategoriaSerializer(read_only=True)
    tecnologias = TecnologiaSerializer(many=True, read_only=True)
    # Campo calculado para a imagem (garante URL completa)
    imagem_url = serializers.SerializerMethodField()

    class Meta:
        model = Projeto
        fields = ['id', 'titulo', 'descricao', 'dificuldade', 'categoria', 
                  'tecnologias', 'etapas', 'imagem', 'imagem_url', 'classe_css_imagem']

    def get_imagem_url(self, obj):
        request = self.context.get('request')
        if obj.imagem and hasattr(obj.imagem, 'url'):
            return request.build_absolute_uri(obj.imagem.url)
        return None