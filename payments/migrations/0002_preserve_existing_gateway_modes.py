from django.conf import settings
from django.db import migrations


def preserve_modes(apps, schema_editor):
    Attempt = apps.get_model('payments', 'PaymentAttempt')
    Order = apps.get_model('orders', 'Order')
    alias = schema_editor.connection.alias
    attempts = Attempt.objects.using(alias)
    orders = Order.objects.using(alias)
    # Existing checkout URLs identify the environment more accurately than a new default.
    attempts.filter(provider='zarinpal', checkout_url__startswith='https://www.zarinpal.com/').update(provider='zarinpal_live')
    if not getattr(settings, 'ZARINPAL_SANDBOX', True):
        attempts.filter(provider='zarinpal', checkout_url='').update(provider='zarinpal_live')
        sandbox_orders = attempts.filter(provider='zarinpal', checkout_url__startswith='https://sandbox.zarinpal.com/').values('order_id')
        orders.filter(payment_provider='zarinpal').exclude(pk__in=sandbox_orders).update(payment_provider='zarinpal_live')
    orders.filter(payment_provider='zarinpal', pk__in=attempts.filter(provider='zarinpal_live').values('order_id')).update(payment_provider='zarinpal_live')


def restore_modes(apps, schema_editor):
    alias = schema_editor.connection.alias
    apps.get_model('payments', 'PaymentAttempt').objects.using(alias).filter(provider='zarinpal_live').update(provider='zarinpal')
    apps.get_model('orders', 'Order').objects.using(alias).filter(payment_provider='zarinpal_live').update(payment_provider='zarinpal')


class Migration(migrations.Migration):
    dependencies = [
        ('payments', '0001_initial'),
        ('orders', '0006_alter_order_payment_provider'),
    ]
    operations = [migrations.RunPython(preserve_modes, restore_modes)]
