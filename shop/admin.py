from django.contrib import admin
from .models import Product, Customer, Order, OrderItem

# Product Admin
admin.site.register(Product)

# Customer Admin
admin.site.register(Customer)
 

# OrderItem Inline


# Order Admin
admin.site.register(Order)

admin.site.register(OrderItem)