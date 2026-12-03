import os,re,json,tempfile
from pathlib import Path
from urllib.parse import urlsplit
os.environ['DJANGO_SETTINGS_MODULE']='config.test_settings'
import django
django.setup()
from django.core.management import call_command
from django.test import Client
from django.contrib.auth import get_user_model
from django.urls import reverse
from products.models import Product,Category
from orders.models import Order,OrderItem
call_command('migrate',verbosity=0)
user=get_user_model().objects.create_user(username='sara',first_name='Sara',last_name='Ahmadi',email='sara@example.com',password='Preview-pass-42',phone='09121234567',city='Tehran',country='Iran',address='12 Example Street')
category=Category.objects.create(name='Everyday essentials',slug='essentials')
for i in range(16):
 product=Product.objects.create(category=category,name=['Studio Headphones','Everyday Tote','Desk Essentials','Travel Mug'][i%4],slug='preview-'+str(i),description='Thoughtfully chosen for your everyday. A simple addition to your collection.',price='49.00',stock=20)
client=Client();client.force_login(user);client.post(reverse('cart:add_to_cart',args=[product.slug]),{'quantity':1})
order=Order.objects.create(user=user,first_name='Sara',last_name='Ahmadi',email=user.email,phone=user.phone,country='Iran',city='Tehran',address=user.address,postal_code='1234567890',subtotal='49.00',total_price='49.00',is_paid=True,status='paid')
OrderItem.objects.create(order=order,product=product,quantity=1,unit_price='49.00')
folder=Path(tempfile.mkdtemp(prefix='charsu-layout-'));root=Path.cwd()
def snapshot(name,response,language):
 assert response.status_code==200,(name,response.status_code)
 html=response.content.decode()
 def stylesheet(m):
  href=m.group(1);filename=root/urlsplit(href).path.lstrip('/')
  if not href.startswith('/static/') or '.css' not in href:return m.group(0)
  if not filename.is_file():return ''
  return '<style>'+re.sub(r'@import[^;]+;','',filename.read_text(encoding='utf-8'))+'</style>'
 html=re.sub(r'<link[^>]+href="([^"]+)"[^>]*>',stylesheet,html)
 def javascript(m):
  href=m.group(2);filename=root/urlsplit(href).path.lstrip('/')
  if not filename.is_file() or href.split('?')[0].endswith(('/vendor.js','/main.js')):return ''
  if 'module' in m.group(1):return '<script type="module" src="'+filename.as_uri()+'"></script>'
  return '<script'+(' type="module"' if 'module' in m.group(1) else '')+'>'+filename.read_text(encoding='utf-8')+'</script>'
 html=re.sub(r'<script([^>]*?)src="([^"]+)"[^>]*>.*?</script>',javascript,html,flags=re.S)
 html=html.replace('"/static/','"'+(root/'static').as_uri()+'/')
 (folder/(name+'-'+language+'.html')).write_text(html,encoding='utf-8')
for language in ['en','fa']:
 client.cookies['django_language']=language
 for name,url in [('landing',reverse('home')),('shop',reverse('storefront')),('product',product.get_absolute_url()),('cart',reverse('cart:cart_detail')),('checkout',reverse('orders:checkout')),('profile',reverse('account_profile')),('contact',reverse('contactus')),('orders',reverse('orders:my_orders')),('email',reverse('account_email')),('password',reverse('account_change_password')),('receipt',reverse('payments:payment_success',args=[order.pk]))]:snapshot(name,client.get(url),language)
 guest=Client();guest.cookies['django_language']=language
 for name,url in [('login',reverse('account_login')),('signup',reverse('account_signup')),('reset',reverse('account_reset_password'))]:snapshot(name,guest.get(url),language)
print(json.dumps({'directory':str(folder),'pages':len(list(folder.glob('*.html')))}))
