from django.db import models

# Create your models here.

class History(models.Model):
    word = models.CharField(max_length=100)
    definition = models.TextField()
    date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.word