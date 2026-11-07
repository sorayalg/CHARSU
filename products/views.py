from django.views.generic import DetailView
from django.shortcuts import redirect

from .models import Product
from .forms import CommentForm


class ProductDetailView(DetailView):
    model = Product
    template_name = 'products/product_detail.html'
    context_object_name = 'product'
    slug_field = 'slug'
    queryset = Product.objects.select_related('category', 'product_type').prefetch_related('images')


    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context.setdefault('comment_form', CommentForm())
        reviews = list(self.object.comments.filter(active=True).select_related('author').order_by('-created_at'))
        context['reviews'] = reviews
        context['rating_average'] = round(sum(int(review.stars) for review in reviews) / len(reviews), 1) if reviews else None
        context['attributes'] = self.object.attributevalue_set.select_related('attribute').all()
        context['related_products'] = Product.objects.filter(
            category=self.object.category, is_available=True, stock__gt=0,
        ).exclude(pk=self.object.pk).prefetch_related('images').order_by('-created_at')[:4]
        return context


    def post(self, request, *args, **kwargs):
        if not request.user.is_authenticated:
            return redirect('account_login')

        self.object = self.get_object()
        form = CommentForm(request.POST)
        if form.is_valid():
            comment = form.save(commit=False)
            comment.product = self.object
            comment.author = request.user
            comment.save()
            return redirect(
                'product_detail',
                slug=self.object.slug
            )
        context = self.get_context_data()
        context['comment_form'] = form
        return self.render_to_response(context)
