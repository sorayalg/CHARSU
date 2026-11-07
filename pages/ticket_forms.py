from django import forms
from django.utils.translation import get_language

from .models import Ticket


class TicketForm(forms.Form):
    subject = forms.CharField(max_length=160)
    category = forms.ChoiceField(choices=Ticket.Category.choices)
    body = forms.CharField(max_length=4000, widget=forms.Textarea(attrs={'rows': 6}))

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        fa = get_language() == 'fa'
        for key, en, persian in [('subject', 'Subject', 'موضوع تیکت'),
                                 ('category', 'Category', 'دسته‌بندی'),
                                 ('body', 'Your message', 'پیام شما')]:
            self.fields[key].label = persian if fa else en
        self.fields['category'].choices = [
            (value, label.split(' / ')[1 if fa else 0]) for value, label in Ticket.Category.choices
        ]


class TicketReplyForm(forms.Form):
    body = forms.CharField(max_length=4000, widget=forms.Textarea(attrs={'rows': 5}))

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['body'].label = 'پاسخ شما' if get_language() == 'fa' else 'Your reply'
