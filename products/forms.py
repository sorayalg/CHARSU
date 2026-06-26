from django import forms
from .models import Comment


class CommentForm(forms.ModelForm):

    class Meta:
        model = Comment
        fields = ['text', 'stars']

        widgets = {
            'text': forms.Textarea(attrs={
                'class': 'form__input form__input--textarea',
                'id': 'review',
            }),

            'stars': forms.Select(attrs={
                'class': 'form__input',
            }),
        }