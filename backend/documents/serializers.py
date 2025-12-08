from rest_framework import serializers
from .models import Document, Category

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description']

class DocumentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Document
        fields =  ['id', 'title', 'slug', 'category', 'short_description', 'source', 'version', 'effective_date', 'number', 'status', 'is_new', 'is_updated', 'file', 'created_at']


class DocumentDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Document
        fields =['id', 'title', 'slug', 'category', 'short_description', 'content', 'source', 'version', 'effective_date', 'number', 'status', 'is_new', 'is_updated', 'file', 'created_at']
