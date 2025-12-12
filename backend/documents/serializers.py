from rest_framework import serializers
from .models import Document, Category

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description']

class DocumentSerializer(serializers.ModelSerializer):
    is_favorite = serializers.BooleanField(read_only=True)
    category = CategorySerializer(read_only=True)
    class Meta:
        model = Document
        fields =  ['id', 'title', 'slug', 'category', 'short_description', 'source', 'version', 'effective_date', 'number', 'status', 'is_new', 'is_updated', 'file', 'created_at', 'is_favorite']

class DocumentDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Document
        fields =['id', 'title', 'slug', 'category', 'short_description', 'content', 'source', 'version', 'effective_date', 'number', 'status', 'is_new', 'is_updated', 'file', 'created_at']


# ---- DODATKOWE SERIALIZERY (dopisz na końcu pliku) ----

class DocumentVersionSerializer(serializers.ModelSerializer):
    """
    Używane do listy wersji dokumentu (DocumentVersionsAPI).
    Rozszerza standardowy DocumentSerializer o pola informacyjne.
    """
    is_favorite = serializers.BooleanField(read_only=True)

    class Meta:
        model = Document
        fields = [
            'id',
            'title',
            'slug',
            'version',
            'effective_date',
            'number',
            'status',
            'created_at',
            'is_favorite',
        ]


class DocumentCompareItemSerializer(serializers.ModelSerializer):
    """
    Prostszy serializer dla pojedynczej porównywanej wersji dokumentu.
    """
    class Meta:
        model = Document
        fields = [
            'id',
            'title',
            'slug',
            'version',
            'effective_date',
            'number',
            'status',
            'content',
            'created_at',
        ]


class DocumentCompareSerializer(serializers.Serializer):
    """
    Zwraca komplet danych porównania:
    - left (DocumentCompareItemSerializer)
    - right (...)
    - html_diff (tabela)
    - unified_diff (tekst)
    """

    left = DocumentCompareItemSerializer()
    right = DocumentCompareItemSerializer()
    html_diff = serializers.CharField()
    unified_diff = serializers.CharField()
