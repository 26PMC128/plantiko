import json
import time
import os
from django.shortcuts import render, redirect
from django.contrib import messages
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.db import transaction
from django.db.models import Q
from .models import Garden, Product, Order, OrderItem, UserProfile, CartItem, WishlistItem
from .forms import RegistrationForm, LoginForm

def seed_initial_data_if_needed():
    try:
        if Garden.objects.count() == 0:
            Garden.objects.create(
                id='g-plantiko-01',
                name='Plantiko Bio-Garden',
                owner='Master Kenji (Admin & Gardener)',
                location='Kyoto Bio-Dome, Central Grid',
                specialty='Zero-G Botanicals, Bonsai & Levitating Foliage',
                total_sales=1450.00,
                plants_count=5
            )

        if UserProfile.objects.count() == 0:
            # Seed Master Gardener
            gardener = UserProfile(
                username='admin@plantiko.in',
                name='Master Kenji (Admin & Gardener)',
                email='admin@plantiko.in',
                role='gardener',
                garden_id='g-plantiko-01',
                garden_name='Plantiko Bio-Garden',
                points=9999,
                status='Master Gardener Active'
            )
            gardener.set_password('admin')
            gardener.save()

            gardener2 = UserProfile(
                username='garden@plantiko.in',
                name='Master Kenji (Admin & Gardener)',
                email='garden@plantiko.in',
                role='gardener',
                garden_id='g-plantiko-01',
                garden_name='Plantiko Bio-Garden',
                points=9999,
                status='Master Gardener Active'
            )
            gardener2.set_password('garden')
            gardener2.save()

            # Seed Customers
            alex = UserProfile(
                username='alex',
                name='Alex Rivera',
                email='alex@plantiko.com',
                role='customer',
                points=1450,
                status='Active Customer'
            )
            alex.set_password('user')
            alex.save()

            edwin = UserProfile(
                username='edwin',
                name='Edwin',
                email='edwin@plantiko.com',
                role='customer',
                points=100,
                status='Active Customer'
            )
            edwin.set_password('Edwin@1234')
            edwin.save()

        if Product.objects.count() == 0:
            default_products = [
                {
                    "id": 'pk-monstera-01',
                    "name": 'Floating Monstera Deliciosa',
                    "garden_id": 'g-plantiko-01',
                    "garden_name": 'Plantiko Bio-Garden',
                    "gardener_name": 'Master Kenji',
                    "category": 'indoor',
                    "price": 189.00,
                    "rating": 4.98,
                    "reviews_count": 142,
                    "image": 'https://m.media-amazon.com/images/I/61RSHZPZ30L._AC_UF1000,1000_QL80_.jpg',
                    "badge": 'Zero-G MagLev',
                    "light": 'bright',
                    "water": 'auto',
                    "pet": 'any',
                    "dimensions": '35cm x 35cm x 45cm',
                    "levitation_stability": '99.9% Quantum Lock',
                    "description": 'The iconic Swiss Cheese plant engineered with neodymium magnetic core. Features 360-degree floating rotation and automated micro-misting.'
                },
                {
                    "id": 'pk-succulent-02',
                    "name": 'Levitating Echeveria Prism',
                    "garden_id": 'g-plantiko-01',
                    "garden_name": 'Plantiko Bio-Garden',
                    "gardener_name": 'Master Kenji',
                    "category": 'succulents',
                    "price": 89.00,
                    "rating": 4.92,
                    "reviews_count": 88,
                    "image": 'https://i.etsystatic.com/30799278/r/il/69ff4e/5871733852/il_570xN.5871733852_ctko.jpg',
                    "badge": 'Pet Safe',
                    "light": 'direct',
                    "water": 'monthly',
                    "pet": 'safe',
                    "dimensions": '18cm x 18cm x 22cm',
                    "levitation_stability": '99.8% Lock',
                    "description": 'Rare pastel violet Echeveria suspended inside a geometric glass terrarium with glowing mint status ring. Ultra low maintenance.'
                },
                {
                    "id": 'pk-orchid-03',
                    "name": 'Ethereal Moonlit Orchid',
                    "garden_id": 'g-plantiko-01',
                    "garden_name": 'Plantiko Bio-Garden',
                    "gardener_name": 'Master Kenji',
                    "category": 'flowering',
                    "price": 149.00,
                    "rating": 4.95,
                    "reviews_count": 110,
                    "image": 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqrBy6FpHjVdDHNe8jieNvip6lpJ3Pex52kiJ6IqgNIH7-fImJ-WmbYNk&s=10',
                    "badge": 'Zero-G MagLev',
                    "light": 'bright',
                    "water": 'weekly',
                    "pet": 'safe',
                    "dimensions": '25cm x 25cm x 40cm',
                    "levitation_stability": '100% Lock',
                    "description": 'Luminescent white orchid species suspended over a brushed obsidian base with ambient glowing pollen aura misting.'
                },
                {
                    "id": 'pk-bonsai-04',
                    "name": 'Plantiko Juniper Bonsai',
                    "garden_id": 'g-plantiko-01',
                    "garden_name": 'Plantiko Bio-Garden',
                    "gardener_name": 'Master Kenji',
                    "category": 'outdoor',
                    "price": 229.00,
                    "rating": 4.99,
                    "reviews_count": 204,
                    "image": 'https://i.etsystatic.com/36859502/r/il/bd4ec9/4351712661/il_fullxfull.4351712661_h1tq.jpg',
                    "badge": 'Masterpiece',
                    "light": 'bright',
                    "water": 'weekly',
                    "pet": 'safe',
                    "dimensions": '40cm x 40cm x 38cm',
                    "levitation_stability": '99.9% Lock',
                    "description": '50-year sculpted Japanese Juniper floating smoothly above a Zen magnetic pedestal. Enhances mental clarity and room acoustics.'
                },
                {
                    "id": 'pk-smartpot-05',
                    "name": 'Money Plant',
                    "garden_id": 'g-plantiko-01',
                    "garden_name": 'Plantiko Bio-Garden',
                    "gardener_name": 'Master Kenji',
                    "category": 'indoor',
                    "price": 119.00,
                    "rating": 4.88,
                    "reviews_count": 76,
                    "image": 'https://i.pinimg.com/736x/4a/0b/9c/4a0b9c53067b00ff072e6d4abc0a27d3.jpg',
                    "badge": 'Smart Hydration',
                    "light": 'low',
                    "water": 'auto',
                    "pet": 'safe',
                    "dimensions": '22cm x 22cm x 12cm',
                    "levitation_stability": '100% Lock',
                    "description": 'Universal magnetic floating base with digital moisture display screen, wireless induction charging, and customizable RGB glow strip.'
                },
                {
                    "id": 'pk-gardener-bonsai-99',
                    "name": 'Chinise Bot Plant',
                    "garden_id": 'g-plantiko-01',
                    "garden_name": 'Plantiko Bio-Garden',
                    "gardener_name": 'Master Kenji',
                    "category": 'indoor',
                    "price": 299.00,
                    "rating": 5.0,
                    "reviews_count": 0,
                    "image": 'https://plantorbit.com/cdn/shop/files/Chinese_Bot_Plant.webp?v=1786351365',
                    "badge": 'Gardener Selection',
                    "light": 'bright',
                    "water": 'auto',
                    "pet": 'any',
                    "dimensions": '30cm x 30cm',
                    "levitation_stability": '99.9% Lock',
                    "description": 'Hand-sculpted zero-gravity Chinese Bot Plant (Chinise Bot Plant) with bio-magnetic levitation pedestal.'
                },
                {
                    "id": 'pk-rubber-07',
                    "name": 'Rubber Plant',
                    "garden_id": 'g-plantiko-01',
                    "garden_name": 'Plantiko Bio-Garden',
                    "gardener_name": 'Master Kenji',
                    "category": 'indoor',
                    "price": 279.50,
                    "rating": 5.0,
                    "reviews_count": 0,
                    "image": 'https://cdn.commmerce.com/uploads/pasumai-thottakalai-1/productImages/full/17113815426908rubber-plant-tall-inntinn-in-1-26730300965021.jpg',
                    "badge": 'MagLev Deluxe',
                    "light": 'bright',
                    "water": 'auto',
                    "pet": 'any',
                    "dimensions": '30cm x 30cm',
                    "levitation_stability": '99.9% Lock',
                    "description": 'Premium zero-gravity Rubber Plant floating smoothly above a Zen pedestal.'
                }
            ]
            for p_data in default_products:
                Product.objects.create(**p_data)
    except Exception as e:
        pass


def get_authenticated_user(request):
    username = request.session.get('username')
    if not username:
        # Check Authorization header token if present
        auth_header = request.headers.get('Authorization', '')
        if auth_header.startswith('Bearer mock-jwt-token-'):
            username = auth_header.replace('Bearer mock-jwt-token-', '').strip()

    if username:
        try:
            return UserProfile.objects.get(username__iexact=username)
        except UserProfile.DoesNotExist:
            pass
    return None


def index_view(request):
    seed_initial_data_if_needed()
    tab = request.GET.get('tab', '')
    user = get_authenticated_user(request)
    context = {'active_tab': 'login', 'current_user': user}
    if tab in ['delivered-orders', 'delivered']:
        context['initial_admin_tab'] = 'delivered-orders'
    elif tab in ['deactivated', 'deactivated-plants']:
        context['initial_admin_tab'] = 'deactivated'
    elif tab:
        context['initial_admin_tab'] = tab
    return render(request, 'plantiko_app/index.html', context)


def delivered_orders_view(request):
    seed_initial_data_if_needed()
    user = get_authenticated_user(request)
    return render(request, 'plantiko_app/index.html', {
        'active_tab': 'admin',
        'initial_admin_tab': 'delivered-orders',
        'current_user': user
    })


def deactivated_plants_view(request):
    seed_initial_data_if_needed()
    user = get_authenticated_user(request)
    return render(request, 'plantiko_app/index.html', {
        'active_tab': 'admin',
        'initial_admin_tab': 'deactivated',
        'current_user': user
    })


def login_view(request):
    seed_initial_data_if_needed()
    if request.user.is_authenticated or request.session.get('username'):
        user = get_authenticated_user(request)
        if user and user.role in ['gardener', 'admin']:
            return render(request, 'plantiko_app/index.html', {'active_tab': 'admin'})
        return redirect('index')

    context = {'active_tab': 'login'}

    if request.method == 'POST':
        email_or_user = request.POST.get('login_email') or request.POST.get('email') or request.POST.get('username') or ''
        password = request.POST.get('login_password') or request.POST.get('password') or ''
        requested_role = request.POST.get('login_role') or request.POST.get('role')

        post_data = request.POST.copy()
        post_data['email'] = email_or_user
        post_data['password'] = password

        form = LoginForm(post_data)
        if form.is_valid():
            email_or_user = form.cleaned_data.get('email') or form.cleaned_data.get('username') or request.POST.get('login_email') or request.POST.get('email', '')
            password = form.cleaned_data.get('password') or request.POST.get('login_password') or request.POST.get('password', '')
            requested_role = request.POST.get('login_role') or request.POST.get('role')

            user = UserProfile.objects.filter(
                Q(username__iexact=email_or_user) | Q(email__iexact=email_or_user) | Q(name__iexact=email_or_user)
            ).first()

            if not user or not user.check_password(password):
                context['login_general_error'] = 'Invalid email/username or password.'
                context['login_field_errors'] = {'email': ['Invalid email/username or password.']}
                messages.error(request, 'Invalid email/username or password.')
                return render(request, 'plantiko_app/index.html', context)

            if user.status and 'inactive' in user.status.lower():
                context['login_general_error'] = 'Account is inactive. Please contact system administrator.'
                messages.error(request, 'Account is inactive. Please contact system administrator.')
                return render(request, 'plantiko_app/index.html', context)

            # Age restriction check: Only users between 25 and 40 can login
            if user.date_of_birth:
                age = user.get_age()
                if age is not None and not (25 <= age <= 40):
                    err_age_msg = f"Access restricted: Only users aged between 25 and 40 are permitted to log in. (Your age is {age})."
                    context['login_general_error'] = err_age_msg
                    context['login_field_errors'] = {'email': [err_age_msg]}
                    messages.error(request, err_age_msg)
                    return render(request, 'plantiko_app/index.html', context)

            if requested_role and requested_role == 'gardener' and user.role not in ['gardener', 'admin']:
                context['login_general_error'] = f"Account '{user.email or user.username}' is a Customer account. Please select Customer Login."
                messages.error(request, f"Account '{user.email or user.username}' is a Customer account. Please select Customer Login.")
                return render(request, 'plantiko_app/index.html', context)

            request.session['username'] = user.username
            request.session.modified = True
            messages.success(request, f"Welcome back, {user.name}!")
            return redirect('index')
        else:
            errors_dict = {}
            first_err = "Please enter your email and password."
            for field, err_list in form.errors.get_json_data().items():
                errors_dict[field] = [e['message'] for e in err_list]
            context['login_field_errors'] = errors_dict
            context['login_general_error'] = first_err
            messages.error(request, first_err)
            return render(request, 'plantiko_app/index.html', context)

    return render(request, 'plantiko_app/index.html', context)


def register_view(request):
    seed_initial_data_if_needed()
    if request.user.is_authenticated or request.session.get('username'):
        return redirect('index')

    context = {'active_tab': 'register'}

    if request.method == 'POST':
        form = RegistrationForm(request.POST)
        if form.is_valid():
            cleaned = form.cleaned_data
            name = cleaned.get('name') or request.POST.get('name', '').strip()
            email = cleaned.get('email') or request.POST.get('email', '').strip()
            phone = cleaned.get('phone') or request.POST.get('phone', '').strip()
            date_of_birth = cleaned.get('date_of_birth')
            role = cleaned.get('role') or request.POST.get('role', 'customer').strip()
            password = cleaned.get('password') or request.POST.get('password', '').strip()
            username = email

            user = UserProfile(
                username=username,
                name=name,
                email=email,
                phone=phone,
                date_of_birth=date_of_birth,
                role=role,
                garden_id='g-plantiko-01' if role == 'gardener' else '',
                garden_name='Plantiko Bio-Garden' if role == 'gardener' else '',
                points=100,
                status='Active Gardener' if role == 'gardener' else 'Active Customer'
            )
            user.set_password(password)
            user.save()

            messages.success(request, "Account created successfully! Please sign in with your credentials.")
            return redirect('login')
        else:
            errors_dict = {}
            first_err = "Registration validation failed. Please check the fields below."
            for field, err_list in form.errors.get_json_data().items():
                msgs = [e['message'] for e in err_list]
                errors_dict[field] = msgs
                if first_err == "Registration validation failed. Please check the fields below." and msgs:
                    first_err = msgs[0]

            context['reg_field_errors'] = errors_dict
            context['reg_general_error'] = first_err
            messages.error(request, first_err)
            return render(request, 'plantiko_app/index.html', context)

    return render(request, 'plantiko_app/index.html', context)


def logout_view(request):
    request.session.flush()
    messages.success(request, "Logged out successfully.")
    return redirect('login')


def health_check_api(request):
    return JsonResponse({
        "status": "ok",
        "message": "Plantiko Backend Engine is up and running",
        "timestamp": time.time()
    })


@csrf_exempt
def gardens_api(request):
    seed_initial_data_if_needed()
    if request.method == 'GET':
        gardens = [g.to_dict() for g in Garden.objects.all()]
        return JsonResponse(gardens, safe=False)
    
    elif request.method == 'POST':
        try:
            data = json.loads(request.body)
            garden_id = data.get('id') or f"g-custom-{int(time.time() * 1000)}"
            garden = Garden.objects.create(
                id=garden_id,
                name=data.get('name', 'New Bio-Garden'),
                owner=data.get('owner', 'Gardener'),
                location=data.get('location', 'Sector 1'),
                specialty=data.get('specialty', 'Botanicals'),
                total_sales=data.get('totalSales', 0.00),
                plants_count=data.get('plantsCount', 0)
            )
            return JsonResponse(garden.to_dict(), status=201)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)
    
    return JsonResponse({"error": "Method not allowed"}, status=405)


@csrf_exempt
def products_api(request):
    seed_initial_data_if_needed()
    if request.method == 'GET':
        if request.GET.get('active_only', 'false').lower() == 'true' or request.GET.get('status') == 'active':
            products = [p.to_dict() for p in Product.objects.filter(is_active=True)]
        elif request.GET.get('status') == 'deactivated':
            products = [p.to_dict() for p in Product.objects.filter(is_active=False)]
        else:
            products = [p.to_dict() for p in Product.objects.all()]
        return JsonResponse(products, safe=False)
    
    elif request.method == 'POST':
        try:
            data = json.loads(request.body)
            product_id = data.get('id') or f"pk-prod-{int(time.time() * 1000)}"
            product = Product.objects.create(
                id=product_id,
                name=data.get('name', 'Levitating Plant'),
                garden_id=data.get('gardenId', ''),
                garden_name=data.get('gardenName', ''),
                gardener_name=data.get('gardenerName', ''),
                category=data.get('category', 'indoor'),
                price=data.get('price', 99.00),
                stock=int(data.get('stock', 10)),
                rating=data.get('rating', 5.0),
                reviews_count=data.get('reviewsCount', 0),
                image=data.get('image', 'static/plantiko_app/assets/monstera.png'),
                badge=data.get('badge', 'Zero-G MagLev'),
                light=data.get('light', 'bright'),
                water=data.get('water', 'auto'),
                pet=data.get('pet', 'any'),
                dimensions=data.get('dimensions', '30cm x 30cm'),
                levitation_stability=data.get('levitationStability', '99.9% Lock'),
                description=data.get('description', ''),
                is_active=bool(data.get('isActive', data.get('is_active', True)))
            )
            
            if product.garden_id:
                try:
                    g = Garden.objects.get(id=product.garden_id)
                    g.plants_count += 1
                    g.save()
                except Garden.DoesNotExist:
                    pass

            return JsonResponse(product.to_dict(), status=201)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)
            
    return JsonResponse({"error": "Method not allowed"}, status=405)


@csrf_exempt
def product_detail_api(request, product_id):
    if request.method == 'DELETE':
        try:
            p = Product.objects.get(id=product_id)
            # Soft deactivate instead of permanent deletion to preserve previous data and histories
            p.is_active = False
            p.save()
            return JsonResponse({"success": True, "message": f"Product {product_id} deactivated", "product": p.to_dict()})
        except Product.DoesNotExist:
            return JsonResponse({"error": "Product not found"}, status=404)

    elif request.method in ['PUT', 'PATCH']:
        try:
            data = json.loads(request.body)
            p = Product.objects.get(id=product_id)

            if 'price' in data:
                p.price = float(data['price'])
            if 'stock' in data:
                p.stock = int(data['stock'])
            if 'name' in data:
                p.name = str(data['name']).strip()
            if 'category' in data:
                p.category = str(data['category']).strip()
            if 'badge' in data:
                p.badge = str(data['badge']).strip()
            if 'description' in data:
                p.description = str(data['description']).strip()
            if 'is_active' in data:
                p.is_active = bool(data['is_active'])
            if 'isActive' in data:
                p.is_active = bool(data['isActive'])
            if 'status' in data:
                p.is_active = (str(data['status']).lower() == 'active')
            if 'action' in data:
                if data['action'] == 'deactivate':
                    p.is_active = False
                elif data['action'] == 'activate':
                    p.is_active = True

            p.save()
            return JsonResponse(p.to_dict())
        except Product.DoesNotExist:
            return JsonResponse({"error": "Product not found"}, status=404)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)
            
    return JsonResponse({"error": "Method not allowed"}, status=405)


@csrf_exempt
def product_deactivate_api(request, product_id):
    if request.method not in ['POST', 'PATCH', 'PUT']:
        return JsonResponse({"error": "Method not allowed"}, status=405)
    try:
        p = Product.objects.get(id=product_id)
        p.is_active = False
        p.save()
        return JsonResponse({
            "success": True,
            "message": f"Plant '{p.name}' deactivated successfully and removed from customer catalog.",
            "product": p.to_dict()
        })
    except Product.DoesNotExist:
        return JsonResponse({"error": "Product not found"}, status=404)


@csrf_exempt
def product_activate_api(request, product_id):
    if request.method not in ['POST', 'PATCH', 'PUT']:
        return JsonResponse({"error": "Method not allowed"}, status=405)
    try:
        p = Product.objects.get(id=product_id)
        p.is_active = True
        p.save()
        return JsonResponse({
            "success": True,
            "message": f"Plant '{p.name}' reactivated successfully and restored to customer catalog.",
            "product": p.to_dict()
        })
    except Product.DoesNotExist:
        return JsonResponse({"error": "Product not found"}, status=404)


@csrf_exempt
def product_history_api(request, product_id):
    try:
        p = Product.objects.get(id=product_id)
    except Product.DoesNotExist:
        return JsonResponse({"error": "Product not found"}, status=404)

    # Find OrderItems related to this product or matching product name
    items = OrderItem.objects.filter(Q(product=p) | Q(product_name__iexact=p.name)).select_related('order')
    
    matching_order_ids = set(items.values_list('order_id', flat=True))
    summary_orders = Order.objects.filter(product_name__icontains=p.name)
    for so in summary_orders:
        matching_order_ids.add(so.id)

    matching_orders = Order.objects.filter(id__in=matching_order_ids).order_by('-id')

    order_history = []
    total_units_sold = 0
    total_revenue_generated = 0.0

    for order in matching_orders:
        order_prod_items = [it for it in order.items.all() if it.product_id == p.id or (it.product_name and it.product_name.strip().lower() == p.name.strip().lower())]
        if order_prod_items:
            qty = sum(it.quantity for it in order_prod_items)
            amount = sum(float(it.price * it.quantity) for it in order_prod_items)
        else:
            qty = order.items_count
            amount = float(order.total)

        total_units_sold += qty
        total_revenue_generated += amount

        order_history.append({
            "orderId": order.id,
            "date": order.date,
            "customer": order.customer,
            "customerUsername": order.customer_username,
            "customerPhone": order.customer_phone,
            "address": order.address,
            "quantity": qty,
            "unitPrice": float(p.price),
            "amount": amount,
            "orderTotal": float(order.total),
            "orderStatus": order.status,
            "paymentMethod": order.payment_method,
            "paymentStatus": order.payment_status,
            "gardenerNote": order.gardener_note
        })

    return JsonResponse({
        "success": True,
        "product": p.to_dict(),
        "stats": {
            "totalOrders": len(order_history),
            "totalUnitsSold": total_units_sold,
            "totalRevenue": round(total_revenue_generated, 2),
            "currentStock": p.stock,
            "status": "active" if p.is_active else "deactivated"
        },
        "history": order_history
    })


@csrf_exempt
def auth_register_api(request):
    seed_initial_data_if_needed()
    if request.method == 'POST':
        try:
            data = json.loads(request.body.decode('utf-8'))
            form = RegistrationForm(data)
            if not form.is_valid():
                errors_dict = {}
                first_msg = "Registration validation failed."
                for field, err_list in form.errors.get_json_data().items():
                    msgs = [e['message'] for e in err_list]
                    errors_dict[field] = msgs
                    if first_msg == "Registration validation failed." and msgs:
                        first_msg = msgs[0]

                return JsonResponse({
                    "success": False,
                    "error": first_msg,
                    "field_errors": errors_dict
                }, status=400)

            cleaned = form.cleaned_data
            name = cleaned.get('name', '')
            email = cleaned.get('email', '')
            username = cleaned.get('username') or email or data.get('username') or name.lower().replace(' ', '_')
            phone = cleaned.get('phone', '')
            date_of_birth = cleaned.get('date_of_birth')
            role = cleaned.get('role', 'customer')
            password = cleaned.get('password', '')

            user = UserProfile(
                username=username,
                name=name,
                email=email or username,
                phone=phone,
                date_of_birth=date_of_birth,
                role=role,
                garden_id='g-plantiko-01' if role == 'gardener' else '',
                garden_name='Plantiko Bio-Garden' if role == 'gardener' else '',
                points=100,
                status='Active Gardener' if role == 'gardener' else 'Active Customer'
            )
            user.set_password(password)
            user.save()

            is_eligible = user.is_age_eligible()
            age = user.get_age()

            if is_eligible:
                request.session['username'] = user.username
                request.session.modified = True
                msg = "User registered successfully"
            else:
                msg = f"Account registered successfully! Note: Login is restricted to users aged between 25 and 40 (Your age is {age})."

            return JsonResponse({
                "success": True,
                "message": msg,
                "can_login": is_eligible,
                "token": f"mock-jwt-token-{user.username}" if is_eligible else None,
                "user": user.to_dict() if is_eligible else None
            }, status=201)
        except Exception as e:
            return JsonResponse({"success": False, "error": str(e)}, status=400)

    return JsonResponse({"error": "Method not allowed"}, status=405)


@csrf_exempt
def auth_login_api(request):
    seed_initial_data_if_needed()
    if request.method == 'POST':
        try:
            data = json.loads(request.body.decode('utf-8'))
            form = LoginForm(data)
            if not form.is_valid():
                errors_dict = {}
                first_msg = "Please enter email and password."
                for field, err_list in form.errors.get_json_data().items():
                    msgs = [e['message'] for e in err_list]
                    errors_dict[field] = msgs
                    if first_msg == "Please enter email and password." and msgs:
                        first_msg = msgs[0]
                return JsonResponse({
                    "success": False,
                    "error": first_msg,
                    "field_errors": errors_dict
                }, status=400)

            email_or_user = form.cleaned_data.get('email') or form.cleaned_data.get('username') or data.get('email') or data.get('username') or ''
            password = form.cleaned_data.get('password', '')
            requested_role = data.get('role', None)

            user = UserProfile.objects.filter(
                Q(username__iexact=email_or_user) | Q(email__iexact=email_or_user) | Q(name__iexact=email_or_user)
            ).first()

            if not user:
                from datetime import date
                if (email_or_user.lower() in ['admin@plantiko.in', 'admin'] and password == 'admin') or \
                   (email_or_user.lower() in ['garden@plantiko.in', 'garden'] and password == 'garden'):
                    user = UserProfile(
                        username='admin@plantiko.in',
                        name='Master Kenji (Admin & Gardener)',
                        email='admin@plantiko.in',
                        date_of_birth=date(1992, 5, 20),
                        role='gardener',
                        garden_id='g-plantiko-01',
                        garden_name='Plantiko Bio-Garden',
                        points=9999,
                        status='Active Gardener'
                    )
                    user.set_password('admin')
                    user.save()
                elif email_or_user.lower() == 'alex' and password == 'user':
                    user = UserProfile(
                        username='alex',
                        name='Alex Rivera',
                        email='alex@plantiko.com',
                        date_of_birth=date(1996, 6, 15),
                        role='customer',
                        points=1450,
                        status='Active Customer'
                    )
                    user.set_password('user')
                    user.save()
                elif email_or_user.lower() == 'edwin' and password == 'Edwin@1234':
                    user = UserProfile(
                        username='edwin',
                        name='Edwin',
                        email='edwin@plantiko.com',
                        date_of_birth=date(1998, 4, 10),
                        role='customer',
                        points=100,
                        status='Active Customer'
                    )
                    user.set_password('Edwin@1234')
                    user.save()

            if not user or not user.check_password(password):
                return JsonResponse({
                    "success": False,
                    "error": "Invalid email/username or password.",
                    "field_errors": {
                        "email": ["Invalid credentials."],
                        "password": ["Invalid credentials."]
                    }
                }, status=401)

            # Prevent inactive users from logging in
            if user.status and 'inactive' in user.status.lower():
                return JsonResponse({
                    "success": False,
                    "error": "Account is inactive. Please contact system administrator.",
                    "field_errors": {
                        "email": ["Account is inactive."]
                    }
                }, status=403)

            # Age restriction check: Only users between 25 and 40 can login
            if user.date_of_birth:
                age = user.get_age()
                if age is not None and not (25 <= age <= 40):
                    err_age_msg = f"Access restricted: Only users aged between 25 and 40 are permitted to log in. (Your age is {age})."
                    return JsonResponse({
                        "success": False,
                        "error": err_age_msg,
                        "field_errors": {
                            "email": [err_age_msg]
                        }
                    }, status=403)

            # Check role compatibility for Gardener Login
            if requested_role and requested_role == 'gardener' and user.role not in ['gardener', 'admin']:
                return JsonResponse({
                    "success": False,
                    "error": f"Account '{user.email or user.username}' is a Customer account. Please select Customer Login or register as a Gardener.",
                    "field_errors": {
                        "role": ["Account role mismatch. Customer account cannot access Gardener Login."]
                    }
                }, status=403)

            request.session['username'] = user.username
            request.session.modified = True

            return JsonResponse({
                "success": True,
                "message": "Logged in successfully",
                "token": f"mock-jwt-token-{user.username}",
                "user": user.to_dict()
            })
        except Exception as e:
            return JsonResponse({"success": False, "error": str(e)}, status=400)

    return JsonResponse({"error": "Method not allowed"}, status=405)


@csrf_exempt
def auth_logout_api(request):
    if request.method == 'POST':
        request.session.flush()
        return JsonResponse({"success": True, "message": "Logged out successfully"})
    return JsonResponse({"error": "Method not allowed"}, status=405)


def auth_me_api(request):
    seed_initial_data_if_needed()
    user = get_authenticated_user(request)
    if user and user.status and 'inactive' not in user.status.lower():
        return JsonResponse({"authenticated": True, "user": user.to_dict()})
    if request.session.get('username'):
        request.session.flush()
    return JsonResponse({"authenticated": False, "user": None}, status=401)


def users_api(request):
    seed_initial_data_if_needed()
    if request.method == 'GET':
        users = [u.to_dict() for u in UserProfile.objects.all()]
        return JsonResponse(users, safe=False)
    return JsonResponse({"error": "Method not allowed"}, status=405)


@csrf_exempt
def orders_api(request):
    seed_initial_data_if_needed()
    if request.method == 'GET':
        user = get_authenticated_user(request)
        cust_filter = request.GET.get('customer')
        gardener_filter = request.GET.get('gardener')

        queryset = Order.objects.all().order_by('-id')

        if cust_filter:
            queryset = queryset.filter(
                Q(customer_username__iexact=cust_filter) | Q(customer__icontains=cust_filter)
            )
        elif gardener_filter:
            queryset = queryset.filter(
                Q(gardener_name__icontains=gardener_filter) | Q(garden_id__iexact=gardener_filter)
            )

        orders = [o.to_dict() for o in queryset]
        return JsonResponse(orders, safe=False)
        
    elif request.method == 'POST':
        try:
            with transaction.atomic():
                data = json.loads(request.body)

                order_id = data.get('id') or f"ord-{int(time.time() * 1000)}"
                customer_name = data.get('customer', 'Guest Customer').strip()
                if not customer_name:
                    return JsonResponse({"error": "Customer name is required"}, status=400)

                user = get_authenticated_user(request)
                customer_username = user.username if user else data.get('customerUsername', '')

                # Parse totals
                subtotal = float(data.get('subtotal', 0.00))
                shipping_fee = float(data.get('shippingFee', 0.00))
                discount = float(data.get('discount', 0.00))
                total = float(data.get('total', max(0.00, subtotal - discount + shipping_fee)))

                product_name_summary = data.get('productName', 'Levitating Botanical')
                
                order = Order.objects.create(
                    id=order_id,
                    date=data.get('date', time.strftime("%Y-%m-%d %H:%M")),
                    customer_username=customer_username,
                    customer=customer_name,
                    customer_phone=data.get('customerPhone', ''),
                    garden_id=data.get('gardenId', 'g-plantiko-01'),
                    garden_name=data.get('gardenName', 'Plantiko Bio-Garden'),
                    gardener_name=data.get('gardenerName', 'Master Kenji'),
                    product_name=product_name_summary,
                    address=data.get('address', 'Standard Delivery Address'),
                    subtotal=subtotal,
                    shipping_fee=shipping_fee,
                    discount=discount,
                    total=total,
                    items_count=int(data.get('itemsCount', 1)),
                    payment_method=data.get('paymentMethod', 'Card'),
                    payment_details=data.get('paymentDetails', 'Instant Verification'),
                    payment_status=data.get('paymentStatus', 'Paid'),
                    transaction_ref=data.get('transactionRef', f"TXN-{int(time.time())}"),
                    status=data.get('status', 'Order Placed'),
                    gardener_note=data.get('gardenerNote', '')
                )

                # Create OrderItems breakdown and decrement purchased stock
                items_data = data.get('items', [])
                if items_data:
                    for item in items_data:
                        prod_id = item.get('productId') or item.get('id')
                        prod_obj = Product.objects.filter(id=prod_id).first() if prod_id else None
                        if not prod_obj:
                            item_name = item.get('productName') or item.get('name')
                            if item_name:
                                prod_obj = Product.objects.filter(name__iexact=item_name).first()

                        item_qty = int(item.get('quantity', 1))
                        OrderItem.objects.create(
                            order=order,
                            product=prod_obj,
                            product_name=item.get('productName') or item.get('name', 'Levitating Plant'),
                            price=float(item.get('price', 0.00)),
                            quantity=item_qty
                        )

                        # Deduct plant inventory stock by purchased quantity
                        if prod_obj:
                            prod_obj.stock = max(0, (prod_obj.stock or 0) - item_qty)
                            prod_obj.save()
                else:
                    # Create single OrderItem summary and deduct stock
                    prod_obj = Product.objects.filter(name__iexact=product_name_summary).first()
                    qty = order.items_count
                    OrderItem.objects.create(
                        order=order,
                        product=prod_obj,
                        product_name=product_name_summary,
                        price=subtotal if subtotal > 0 else total,
                        quantity=qty
                    )
                    if prod_obj:
                        prod_obj.stock = max(0, (prod_obj.stock or 0) - qty)
                        prod_obj.save()

                # Clear DB Cart for logged in user upon order creation
                if user:
                    CartItem.objects.filter(user=user).delete()

                return JsonResponse(order.to_dict(), status=201)
        except Exception as e:
            return JsonResponse({"error": f"Failed to save order in database: {str(e)}"}, status=400)

    elif request.method in ['PATCH', 'PUT']:
        try:
            data = json.loads(request.body)
            order_id = data.get('id') or data.get('orderId')
            new_status = data.get('status')
            gardener_note = data.get('gardenerNote')
            if not order_id or not new_status:
                return JsonResponse({"error": "Order ID and status are required"}, status=400)

            order = None
            for lookup_id in [order_id, f"#{order_id}", str(order_id).lstrip('#')]:
                try:
                    order = Order.objects.get(id=lookup_id)
                    break
                except Order.DoesNotExist:
                    continue

            if not order:
                return JsonResponse({"error": f"Order {order_id} not found"}, status=404)

            order.status = new_status
            if gardener_note is not None:
                order.gardener_note = gardener_note
            order.save()
            return JsonResponse(order.to_dict())
        except Exception as e:
            return JsonResponse({"error": f"Failed to update order status: {str(e)}"}, status=400)

    return JsonResponse({"error": "Method not allowed"}, status=405)


@csrf_exempt
def order_status_api(request, order_id):
    if request.method in ['PATCH', 'POST', 'PUT']:
        try:
            data = json.loads(request.body)
            new_status = data.get('status')
            gardener_note = data.get('gardenerNote')
            if not new_status:
                return JsonResponse({"error": "Status is required"}, status=400)
                
            order = None
            for lookup_id in [order_id, f"#{order_id}", str(order_id).lstrip('#')]:
                try:
                    order = Order.objects.get(id=lookup_id)
                    break
                except Order.DoesNotExist:
                    continue

            if not order:
                return JsonResponse({"error": f"Order {order_id} not found"}, status=404)

            order.status = new_status
            if gardener_note is not None:
                order.gardener_note = gardener_note
            order.save()

            return JsonResponse(order.to_dict())
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)
            
    return JsonResponse({"error": "Method not allowed"}, status=405)


@csrf_exempt
def cart_api(request):
    seed_initial_data_if_needed()
    user = get_authenticated_user(request)
    if not user:
        return JsonResponse({"error": "Authentication required"}, status=401)

    if request.method == 'GET':
        items = CartItem.objects.filter(user=user)
        return JsonResponse([item.to_dict() for item in items], safe=False)

    elif request.method == 'POST':
        try:
            data = json.loads(request.body)
            product_id = data.get('productId')
            quantity = int(data.get('quantity', 1))

            product = Product.objects.get(id=product_id)
            cart_item, created = CartItem.objects.get_or_create(user=user, product=product)

            if not created:
                cart_item.quantity += quantity
            else:
                cart_item.quantity = max(1, quantity)

            if cart_item.quantity <= 0:
                cart_item.delete()
                return JsonResponse({"success": True, "message": "Item removed from cart"})
            else:
                cart_item.save()
                return JsonResponse(cart_item.to_dict())
        except Product.DoesNotExist:
            return JsonResponse({"error": "Product not found"}, status=404)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)

    return JsonResponse({"error": "Method not allowed"}, status=405)


@csrf_exempt
def cart_detail_api(request, product_id):
    user = get_authenticated_user(request)
    if not user:
        return JsonResponse({"error": "Authentication required"}, status=401)

    if request.method == 'DELETE':
        CartItem.objects.filter(user=user, product_id=product_id).delete()
        return JsonResponse({"success": True, "message": "Item removed from cart"})

    elif request.method == 'PUT':
        try:
            data = json.loads(request.body)
            quantity = int(data.get('quantity', 1))
            if quantity <= 0:
                CartItem.objects.filter(user=user, product_id=product_id).delete()
                return JsonResponse({"success": True, "message": "Item removed from cart"})
            else:
                cart_item = CartItem.objects.get(user=user, product_id=product_id)
                cart_item.quantity = quantity
                cart_item.save()
                return JsonResponse(cart_item.to_dict())
        except CartItem.DoesNotExist:
            return JsonResponse({"error": "Item not in cart"}, status=404)

    return JsonResponse({"error": "Method not allowed"}, status=405)


@csrf_exempt
def wishlist_api(request):
    seed_initial_data_if_needed()
    user = get_authenticated_user(request)
    if not user:
        return JsonResponse({"error": "Authentication required"}, status=401)

    if request.method == 'GET':
        items = WishlistItem.objects.filter(user=user)
        return JsonResponse([item.to_dict() for item in items], safe=False)

    elif request.method == 'POST':
        try:
            data = json.loads(request.body)
            product_id = data.get('productId')
            product = Product.objects.get(id=product_id)
            wish_item, created = WishlistItem.objects.get_or_create(user=user, product=product)
            return JsonResponse(wish_item.to_dict(), status=201)
        except Product.DoesNotExist:
            return JsonResponse({"error": "Product not found"}, status=404)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)

    return JsonResponse({"error": "Method not allowed"}, status=405)


@csrf_exempt
def wishlist_detail_api(request, product_id):
    user = get_authenticated_user(request)
    if not user:
        return JsonResponse({"error": "Authentication required"}, status=401)

    if request.method == 'DELETE':
        WishlistItem.objects.filter(user=user, product_id=product_id).delete()
        return JsonResponse({"success": True, "message": "Item removed from wishlist"})

    return JsonResponse({"error": "Method not allowed"}, status=405)


@csrf_exempt
def garden_detail_api(request, garden_id):
    seed_initial_data_if_needed()
    try:
        garden = Garden.objects.get(id=garden_id)
    except Garden.DoesNotExist:
        garden = Garden.objects.first()
        if not garden:
            garden = Garden.objects.create(
                id=garden_id,
                name='Plantiko Bio-Garden',
                owner='Master Kenji (Admin & Gardener)',
                location='Kyoto Bio-Dome, Central Grid',
                specialty='Zero-G Botanicals, Bonsai & Levitating Foliage'
            )

    if request.method == 'GET':
        return JsonResponse(garden.to_dict())

    elif request.method in ['PUT', 'PATCH']:
        try:
            data = json.loads(request.body)
            if 'name' in data and data['name'].strip():
                garden.name = data['name'].strip()
            if 'owner' in data and data['owner'].strip():
                garden.owner = data['owner'].strip()
            if 'location' in data and data['location'].strip():
                garden.location = data['location'].strip()
            if 'specialty' in data and data['specialty'].strip():
                garden.specialty = data['specialty'].strip()

            garden.save()
            return JsonResponse(garden.to_dict())
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)

    return JsonResponse({"error": "Method not allowed"}, status=405)


@csrf_exempt
def auth_profile_api(request):
    seed_initial_data_if_needed()
    user = get_authenticated_user(request)
    if not user:
        return JsonResponse({"error": "Authentication required"}, status=401)

    if request.method == 'GET':
        return JsonResponse(user.to_dict())

    elif request.method in ['PUT', 'PATCH']:
        try:
            data = json.loads(request.body)
            if 'name' in data and data['name'].strip():
                user.name = data['name'].strip()
            if 'email' in data:
                user.email = data['email'].strip()
            if 'password' in data and data['password'].strip():
                user.set_password(data['password'].strip())

            user.save()
            return JsonResponse({"success": True, "message": "Profile updated successfully", "user": user.to_dict()})
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)

    return JsonResponse({"error": "Method not allowed"}, status=405)


def gardener_analytics_api(request):
    seed_initial_data_if_needed()
    all_orders = Order.objects.all()
    all_products = Product.objects.all()

    total_revenue = sum(float(o.total) for o in all_orders)
    delivered_sales = sum(float(o.total) for o in all_orders if 'delivered' in o.status.lower())
    pending_revenue = sum(float(o.total) for o in all_orders if 'delivered' not in o.status.lower())
    
    total_orders_count = all_orders.count()
    delivered_orders_count = sum(1 for o in all_orders if 'delivered' in o.status.lower())
    active_orders_count = total_orders_count - delivered_orders_count

    listed_plants_count = all_products.count()
    listed_stock_value = sum(float(p.price) * p.stock for p in all_products)

    return JsonResponse({
        "totalRevenue": total_revenue,
        "deliveredSales": delivered_sales,
        "pendingRevenue": pending_revenue,
        "totalOrdersCount": total_orders_count,
        "deliveredOrdersCount": delivered_orders_count,
        "activeOrdersCount": active_orders_count,
        "listedPlantsCount": listed_plants_count,
        "listedStockValue": listed_stock_value
    })

