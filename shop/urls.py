from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('product/', views.product, name='product'),
    path('cart/', views.cart, name='cart'),
    path('add-product/', views.add_product, name='add_product'),
    path('edit-product/<int:product_id>/', views.edit_product, name='edit_product'),
    path('manage-products/', views.manage_products, name='manage_products'),
    path('delete-product/<int:product_id>/', views.delete_product, name='delete_product'),
     path('register/', views.register, name='register'),
    path('login/', views.login_user, name='login'),
]
