from django import forms
from django.utils.translation import gettext_lazy as _, get_language
from .models import Comment


class CommentForm(forms.ModelForm):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['text'].widget.attrs.update({
            'rows': 5,
            'aria-describedby': 'review-message-help review-message-errors',
            'placeholder': (
                'از تجربه‌تان بگویید؛ چه چیزی را دوست داشتید و چه چیزی می‌توانست بهتر باشد؟'
                if (get_language() or '').startswith('fa') else
                'What did you like? What could be better? Share your experience…'
            ),
        })

    stars = forms.ChoiceField(
        choices=[('1', _('Poor')), ('2', _('Fair')), ('3', _('Good')),
                 ('4', _('Very good')), ('5', _('Excellent'))],
        widget=forms.RadioSelect,
        required=True,
    )

    class Meta:
        model = Comment
        fields = ['text', 'stars']

        widgets = {
            'text': forms.Textarea(attrs={
                'class': 'form__input form__input--textarea',
                'id': 'review',
            }),

        }
