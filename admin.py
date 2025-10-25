from django.contrib import admin
from .models import Payment

@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ('user', 'amount', 'payment_method', 'payment_date', 'transaction_id')
    search_fields = ('user__email', 'transaction_id')
    list_filter = ('payment_method', 'payment_date')





