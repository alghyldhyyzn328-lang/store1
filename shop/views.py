from django.shortcuts import render, redirect, get_object_or_404
from django.http import HttpResponse
from django.contrib import messages
from .models import *
from .forms import *
from django.contrib.auth.models import User
from django.contrib.auth import authenticate,login
from django.contrib.admin.views.decorators import staff_member_required
from .forms import ProductForm
from django.core.cache import cache
from django.utils.timezone import now


# Create your views here.

def home(request):
    products = Product.objects.filter(category='monitors')[:6]  # Get latest 6 monitors for homepage
    return render(request, 'index.html', {'products': products})

def product(request):
    products = Product.objects.all()
    categories = Product.CATEGORY_CHOICES
    
    # Filter by category if provided
    category = request.GET.get('category')
    if category:
        products = products.filter(category=category)
    
    return render(request, 'products.html', {
        'products': products,
        'categories': categories,
        'selected_category': category
    })

def cart(request):
    return render(request, 'cart.html')

@staff_member_required(login_url='/login/')
def add_product(request):
    form = ProductForm(request.POST or None, request.FILES or None)

    if request.method == 'POST':
        if form.is_valid():
            form.save()
            return redirect('manage_products')

    return render(request, 'add_product.html', {'form': form})


# @staff_member_required(login_url='/login/')
# def add_product(request):
#     if request.method == 'POST':
#         name = request.POST.get('name')
#         description = request.POST.get('description')
#         price = request.POST.get('price')
#         category = request.POST.get('category')
#         brand = request.POST.get('brand')
#         stock = request.POST.get('stock')
#         image = request.FILES.get('image')
        
#         try:
#             product = Product.objects.create(
#                 name=name,
#                 description=description,
#                 price=price,
#                 category=category,
#                 brand=brand,
#                 stock=stock,
#                 image=image
#             )
#             messages.success(request, f'Product "{name}" added successfully!')
#             return redirect('manage_products')
#         except Exception as e:
#             messages.error(request, f'Error adding product: {str(e)}')
    
#     categories = Product.CATEGORY_CHOICES
#     return render(request, 'add_product.html', {'categories': categories})

@staff_member_required(login_url='/login/')
def delete_product(request, product_id):
    product = get_object_or_404(Product, id=product_id)
    product_name = product.name
    
    try:
        # Delete the image file if it exists
        if product.image:
            product.image.delete()
        product.delete()
        messages.success(request, f'Product "{product_name}" deleted successfully!')
    except Exception as e:
        messages.error(request, f'Error deleting product: {str(e)}')
    
    return redirect('manage_products')

@staff_member_required(login_url='/login/')
def manage_products(request):
    products = Product.objects.all()
    return render(request, 'manage_products.html', {'products': products})

@staff_member_required(login_url='/login/')
def edit_product(request, product_id):
    product = get_object_or_404(Product, id=product_id)
    
    if request.method == 'POST':
        product.name = request.POST.get('name')
        product.description = request.POST.get('description')
        product.price = request.POST.get('price')
        product.category = request.POST.get('category')
        product.brand = request.POST.get('brand')
        product.stock = request.POST.get('stock')
        
        # Handle image update
        if request.FILES.get('image'):
            # Delete old image if exists
            if product.image:
                product.image.delete()
            product.image = request.FILES.get('image')
        
        try:
            product.save()
            messages.success(request, f'Product "{product.name}" updated successfully!')
            return redirect('manage_products')
        except Exception as e:
            messages.error(request, f'Error updating product: {str(e)}')
    
    categories = Product.CATEGORY_CHOICES
    return render(request, 'edit_product.html', {
        'product': product,
        'categories': categories
    })

def register(request):
    if request.method == "POST":
        form = FullRegisterForm(request.POST)
        if form.is_valid():
            # Create User
            user = User.objects.create_user(
                username=form.cleaned_data['username'],
                email=form.cleaned_data['email'],
                password=form.cleaned_data['password']
            )
            # Create Customer
            Customer.objects.create(
                user=user,
                phone=form.cleaned_data['phone'],
                address=form.cleaned_data['address'],
                city=form.cleaned_data['city'],
                state=form.cleaned_data['state'],
                zip_code=form.cleaned_data['zip_code'],
                country=form.cleaned_data['country']
            )
            # Log in the user
            login(request, user)  # <-- هنا
            return redirect('home')
    else:
        form = FullRegisterForm()

    return render(request, "register.html", {"form": form})

# def login_user(request):
#     error = None
#     if request.method == "POST":
#         username = request.POST.get("username")
#         password = request.POST.get("password")
        
#         # التحقق من المستخدم
#         user = authenticate(request, username=username, password=password)
#         if user:
#             login(request, user)  # تسجيل الدخول
#             return redirect("home")  # غيّرها حسب الصفحة الرئيسية
#         else:
#             error = "Invalid username or password"

#     return render(request, "login.html", {"error": error})

def login_user(request):
    ip = request.META.get('REMOTE_ADDR')
    key = f"login_attempts_{ip}"
    attempts = cache.get(key, 0)

    if attempts >= 5:
        return HttpResponse("Too many login attempts. Try again later.", status=429)

    if request.method == "POST":
        username = request.POST.get("username")
        password = request.POST.get("password")

        user = authenticate(request, username=username, password=password)
        if user:
            cache.delete(key)
            login(request, user)
            return redirect("home")
        else:
            cache.set(key, attempts + 1, timeout=300)

    return render(request, "login.html")
