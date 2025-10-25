from rest_framework import serializers
from .models import Payment

class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = [
            'id',
            'user',
            'amount',
            'payment_method',
            'payment_date',
            'transaction_id'
        ]
        read_only_fields = ['id', 'user', 'payment_date']

