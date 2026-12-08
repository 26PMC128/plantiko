import os
import json
from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from plantiko_app.models import Garden, Product, Order, UserProfile

SEED_DATA = {
  "gardens": [
    {
      "id": "g-plantiko-01",
      "name": "Plantiko Bio-Garden",
      "owner": "Master Kenji (Admin & Gardener)",
      "location": "Kyoto Bio-Dome, Central Grid",
      "specialty": "Zero-G Botanicals, Bonsai & Levitating Foliage",
      "totalSales": 1450.00,
      "plantsCount": 5
    }
  ],
  "products": [
    {
      "id": "pk-monstera-01",
      "name": "Floating Monstera Deliciosa",
      "gardenId": "g-plantiko-01",
      "gardenName": "Plantiko Bio-Garden",
      "gardenerName": "Master Kenji (Admin & Gardener)",
      "category": "indoor",
      "price": 189,
      "rating": 4.98,
      "reviewsCount": 142,
      "image": "https://m.media-amazon.com/images/I/61RSHZPZ30L._AC_UF1000,1000_QL80_.jpg",
      "badge": "Zero-G MagLev",
      "light": "bright",
      "water": "auto",
      "pet": "any",
      "dimensions": "35cm x 35cm x 45cm",
      "levitationStability": "99.9% Quantum Lock",
      "description": "The iconic Swiss Cheese plant engineered with neodymium magnetic core. Features 360-degree floating rotation and automated micro-misting."
    },
    {
      "id": "pk-succulent-02",
      "name": "Levitating Echeveria Prism",
      "gardenId": "g-plantiko-01",
      "gardenName": "Plantiko Bio-Garden",
      "gardenerName": "Master Kenji (Admin & Gardener)",
      "category": "succulents",
      "price": 89,
      "rating": 4.92,
      "reviewsCount": 88,
      "image": "https://i.etsystatic.com/30799278/r/il/69ff4e/5871733852/il_570xN.5871733852_ctko.jpg",
      "badge": "Pet Safe",
      "light": "direct",
      "water": "monthly",
      "pet": "safe",
      "dimensions": "18cm x 18cm x 22cm",
      "levitationStability": "99.8% Lock",
      "description": "Rare pastel violet Echeveria suspended inside a geometric glass terrarium with glowing mint status ring. Ultra low maintenance."
    },
    {
      "id": "pk-orchid-03",
      "name": "Ethereal Moonlit Orchid",
      "gardenId": "g-plantiko-01",
      "gardenName": "Plantiko Bio-Garden",
      "gardenerName": "Master Kenji (Admin & Gardener)",
      "category": "flowering",
      "price": 149,
      "rating": 4.95,
      "reviewsCount": 110,
      "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqrBy6FpHjVdDHNe8jieNvip6lpJ3Pex52kiJ6IqgNIH7-fImJ-WmbYNk&s=10",
      "badge": "Zero-G MagLev",
      "light": "bright",
      "water": "weekly",
      "pet": "safe",
      "dimensions": "25cm x 25cm x 40cm",
      "levitationStability": "100% Lock",
      "description": "Luminescent white orchid species suspended over a brushed obsidian base with ambient glowing pollen aura misting."
    },
    {
      "id": "pk-bonsai-04",
      "name": "Plantiko Juniper Bonsai",
      "gardenId": "g-plantiko-01",
      "gardenName": "Plantiko Bio-Garden",
      "gardenerName": "Master Kenji (Admin & Gardener)",
      "category": "outdoor",
      "price": 229,
      "rating": 4.99,
      "reviewsCount": 204,
      "image": "https://i.etsystatic.com/36859502/r/il/bd4ec9/4351712661/il_fullxfull.4351712661_h1tq.jpg",
      "badge": "Masterpiece",
      "light": "bright",
      "water": "weekly",
      "pet": "safe",
      "dimensions": "40cm x 40cm x 38cm",
      "levitationStability": "99.9% Lock",
      "description": "50-year sculpted Japanese Juniper floating smoothly above a Zen magnetic pedestal. Enhances mental clarity and room acoustics."
    },
    {
      "id": "pk-smartpot-05",
      "name": "Money Plant",
      "gardenId": "g-plantiko-01",
      "gardenName": "Plantiko Bio-Garden",
      "gardenerName": "Master Kenji (Admin & Gardener)",
      "category": "indoor",
      "price": 119,
      "rating": 4.88,
      "reviewsCount": 76,
      "image": "https://i.pinimg.com/736x/4a/0b/9c/4a0b9c53067b00ff072e6d4abc0a27d3.jpg",
      "badge": "Smart Hydration",
      "light": "low",
      "water": "auto",
      "pet": "safe",
      "dimensions": "22cm x 22cm x 12cm",
      "levitationStability": "100% Lock",
      "description": "Universal magnetic floating base with digital moisture display screen, wireless induction charging, and customizable RGB glow strip."
    },
    {
      "id": "pk-gardener-bonsai-99",
      "name": "Chinise Bot Plant",
      "gardenId": "g-plantiko-01",
      "gardenName": "Plantiko Bio-Garden",
      "gardenerName": "Master Kenji (Admin & Gardener)",
      "category": "indoor",
      "price": 299,
      "rating": 5.0,
      "reviewsCount": 0,
      "image": "https://plantorbit.com/cdn/shop/files/Chinese_Bot_Plant.webp?v=1786351365",
      "badge": "Gardener Selection",
      "light": "bright",
      "water": "auto",
      "pet": "any",
      "dimensions": "30cm x 30cm",
      "levitationStability": "99.9% Lock",
      "description": "Hand-sculpted zero-gravity Chinese Bot Plant (Chinise Bot Plant) with bio-magnetic levitation pedestal."
    },
    {
      "id": "pk-rubber-07",
      "name": "Rubber Plant",
      "gardenId": "g-plantiko-01",
      "gardenName": "Plantiko Bio-Garden",
      "gardenerName": "Master Kenji (Admin & Gardener)",
      "category": "indoor",
      "price": 279.50,
      "rating": 5.0,
      "reviewsCount": 0,
      "image": "https://cdn.commmerce.com/uploads/pasumai-thottakalai-1/productImages/full/17113815426908rubber-plant-tall-inntinn-in-1-26730300965021.jpg",
      "badge": "MagLev Deluxe",
      "light": "bright",
      "water": "auto",
      "pet": "any",
      "dimensions": "30cm x 30cm",
      "levitationStability": "99.9% Lock",
      "description": "Premium zero-gravity Rubber Plant floating smoothly above a Zen pedestal."
    }
  ],
  "orders": [],
  "users": [
    {
      "username": "admin@plantiko.in",
      "password": "admin",
      "name": "Master Kenji (Admin & Gardener)",
      "email": "admin@plantiko.in",
      "role": "admin",
      "gardenId": "g-plantiko-01",
      "gardenName": "Plantiko Bio-Garden",
      "points": 9999,
      "status": "Admin & Gardener Active"
    },
    {
      "username": "garden@plantiko.in",
      "password": "garden",
      "name": "Master Kenji (Admin & Gardener)",
      "email": "garden@plantiko.in",
      "role": "admin",
      "gardenId": "g-plantiko-01",
      "gardenName": "Plantiko Bio-Garden",
      "points": 9999,
      "status": "Admin & Gardener Active"
    },
    {
      "username": "alex",
      "password": "user",
      "name": "Alex Rivera",
      "email": "alex@plantiko.com",
      "role": "customer",
      "gardenId": "",
      "points": 1450,
      "status": "Active Customer"
    },
    {
      "username": "edwin",
      "password": "Edwin@1234",
      "name": "Edwin",
      "email": "edwin@plantiko.com",
      "role": "customer",
      "gardenId": "",
      "points": 100,
      "status": "active"
    },
    {
      "username": "jane@example.com",
      "password": "mypassword123",
      "name": "Jane Doe",
      "email": "jane@example.com",
      "role": "customer",
      "gardenId": "",
      "points": 100,
      "status": "active"
    },
    {
      "username": "botanist_user",
      "password": "securepass123",
      "name": "Dr. Flora Botanist",
      "email": "",
      "role": "customer",
      "gardenId": "",
      "points": 100,
      "status": "active"
    },
    {
      "username": "Test User",
      "password": "mypassword",
      "name": "Test User",
      "email": "testuser@example.com",
      "role": "customer",
      "gardenId": "",
      "points": 100,
      "status": "active"
    }
  ]
}

class Command(BaseCommand):
    help = 'Seeds initial Plantiko data into Django database'

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.SUCCESS('Seeding Plantiko data for Single Garden...'))
        
        # Load external database.json if available
        json_path = "/Users/edwinbiju/Downloads/plantiko-main/database.json"
        data = SEED_DATA
        if os.path.exists(json_path):
            try:
                with open(json_path, 'r', encoding='utf-8') as f:
                    data = json.load(f)
                existing_usernames = {u.get('username', '').lower() for u in data.get('users', [])}
                for seed_u in SEED_DATA.get('users', []):
                    if seed_u.get('username', '').lower() not in existing_usernames:
                        data.setdefault('users', []).append(seed_u)
            except Exception as e:
                self.stdout.write(self.style.WARNING(f"Could not read {json_path}: {e}. Using fallback seed data."))

        # Enforce single garden model: clear non-primary gardens
        Garden.objects.exclude(id='g-plantiko-01').delete()

        # 1. Seed Single Garden
        for item in SEED_DATA['gardens']:
            Garden.objects.update_or_create(
                id=item['id'],
                defaults={
                    'name': item['name'],
                    'owner': item['owner'],
                    'location': item['location'],
                    'specialty': item['specialty'],
                    'total_sales': item.get('totalSales', 1450.00),
                    'plants_count': item.get('plantsCount', 5),
                }
            )

        # 2. Seed Products
        for item in SEED_DATA['products']:
            Product.objects.update_or_create(
                id=item['id'],
                defaults={
                    'name': item['name'],
                    'garden_id': 'g-plantiko-01',
                    'garden_name': 'Plantiko Bio-Garden',
                    'gardener_name': 'Master Kenji (Admin & Gardener)',
                    'category': item.get('category', 'indoor'),
                    'price': item.get('price', 0),
                    'rating': item.get('rating', 5.0),
                    'reviews_count': item.get('reviewsCount', 0),
                    'image': item.get('image', ''),
                    'badge': item.get('badge', ''),
                    'light': item.get('light', ''),
                    'water': item.get('water', ''),
                    'pet': item.get('pet', ''),
                    'dimensions': item.get('dimensions', ''),
                    'levitation_stability': item.get('levitationStability', ''),
                    'description': item.get('description', ''),
                    'is_active': item.get('isActive', item.get('is_active', True)),
                }
            )

        # 3. Seed Orders
        for item in data.get('orders', []):
            Order.objects.update_or_create(
                id=item['id'],
                defaults={
                    'date': item.get('date', ''),
                    'customer': item.get('customer', ''),
                    'customer_phone': item.get('customerPhone', ''),
                    'garden_id': 'g-plantiko-01',
                    'garden_name': 'Plantiko Bio-Garden',
                    'gardener_name': 'Master Kenji (Admin & Gardener)',
                    'product_name': item.get('productName', ''),
                    'address': item.get('address', ''),
                    'subtotal': item.get('subtotal', 0),
                    'shipping_fee': item.get('shippingFee', 0),
                    'discount': item.get('discount', 0),
                    'total': item.get('total', 0),
                    'items_count': item.get('itemsCount', 1),
                    'payment_method': item.get('paymentMethod', 'Card'),
                    'payment_details': item.get('paymentDetails', ''),
                    'payment_status': item.get('paymentStatus', 'Paid'),
                    'transaction_ref': item.get('transactionRef', ''),
                    'status': item.get('status', 'Processing'),
                }
            )

        # 4. Seed Users
        for item in SEED_DATA['users']:
            UserProfile.objects.update_or_create(
                username=item['username'],
                defaults={
                    'password': item.get('password', 'password'),
                    'name': item.get('name', item['username']),
                    'email': item.get('email', ''),
                    'date_of_birth': item.get('date_of_birth', '1995-05-15'),
                    'role': item.get('role', 'customer'),
                    'garden_id': item.get('gardenId', ''),
                    'garden_name': item.get('gardenName', ''),
                    'points': item.get('points', 100),
                    'status': item.get('status', 'active'),
                }
            )

        # 5. Ensure standard Django superuser for /admin/
        if not User.objects.filter(username='admin@plantiko.in').exists():
            User.objects.create_superuser('admin@plantiko.in', 'admin@plantiko.in', 'admin')
        else:
            su = User.objects.get(username='admin@plantiko.in')
            su.set_password('admin')
            su.is_staff = True
            su.is_superuser = True
            su.save()

        self.stdout.write(self.style.SUCCESS('Successfully seeded database with single garden & Admin & Gardener credentials!'))
