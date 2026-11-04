from django.views.generic import ListView, DetailView
from django.shortcuts import redirect

from .models import Product
from .forms import CommentForm


class ProductListView(ListView):
    model = Product
    template_name = 'products/product_list.html'
    context_object_name = 'products'
    paginate_by = 4
    queryset = Product.objects.all().order_by("id")


class ProductDetailView(DetailView):
    model = Product
    template_name = 'products/product_detail.html'
    context_object_name = 'product'
    slug_field = 'slug'


    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['comment_form'] = CommentForm()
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
