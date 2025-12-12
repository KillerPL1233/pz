from django.db import models

class Position(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name


class Subject(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name


class Teacher(models.Model):
    name = models.CharField(max_length=100)
    position = models.ForeignKey(Position, on_delete=models.SET_NULL, null=True)
    subjects = models.ManyToManyField(Subject)

    def __str__(self):
        return self.name


class PensumRule(models.Model):
    level = models.CharField(max_length=100)  # np. "SP", "LO", "Technikum"
    required_hours = models.IntegerField()    # np. 18

    def __str__(self):
        return f"{self.level} — {self.required_hours} godzin"


class MergedClass(models.Model):
    class_a = models.CharField(max_length=100)
    class_b = models.CharField(max_length=100)
    hours = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.class_a} + {self.class_b}"


class PensumResult(models.Model):
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE)
    total_hours = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

