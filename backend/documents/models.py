# documents/models.py
from django.db import models
from django.utils.text import slugify
from django.conf import settings

class Category(models.Model):

    name = models.CharField(max_length=200, unique=True)
    slug = models.SlugField(max_length=200, unique=True)
    description = models.TextField(blank=True)

    class Meta:
        verbose_name = "Kategoria"
        verbose_name_plural = "Kategorie"

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)
        
class Favorite(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="favorites"
    )
    document = models.ForeignKey(
        'Document',
        on_delete=models.CASCADE,
        related_name="favorited_by"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("user", "document")
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.user.username} -> {self.document.title}"

class Document(models.Model):
    
    category = models.ForeignKey(
        Category,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="documents",
    )

  
    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200, unique=True, blank=True)
    file = models.FileField(upload_to="documents/", blank=True, null=True)
    content = models.TextField(blank=True)

    
    short_description = models.TextField(blank=True)                  
    source = models.CharField(max_length=255, blank=True)           
    version = models.CharField(max_length=50, blank=True)          
    effective_date = models.DateField(null=True, blank=True)         
    number = models.CharField(max_length=100, blank=True)            
    status = models.CharField(max_length=30, blank=True)           

    is_new = models.BooleanField(default=False)
    is_updated = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
       
        if not self.slug:
            base_slug = slugify(self.title)
            slug = base_slug
            counter = 1
            while Document.objects.filter(slug=slug).exists():
                slug = f"{base_slug}-{counter}"
                counter += 1
            self.slug = slug
        super().save(*args, **kwargs)

