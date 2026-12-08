from django.test import TestCase, Client
import json
from .models import UserProfile

class RegistrationUsernameTestCase(TestCase):
    def setUp(self):
        self.client = Client()
        # Seed an existing customer and gardener
        UserProfile.objects.create(
            username='existing_customer',
            password='password123',
            name='Existing Customer',
            email='customer@example.com',
            role='customer'
        )
        UserProfile.objects.create(
            username='existing_gardener',
            password='password123',
            name='Existing Gardener',
            email='gardener@example.com',
            role='gardener'
        )

    def test_register_customer_success(self):
        payload = {
            'username': 'new_customer',
            'password': 'pass123',
            'name': 'New Customer',
            'email': 'newcustomer@example.com',
            'date_of_birth': '1995-05-15',
            'role': 'customer'
        }
        response = self.client.post(
            '/api/auth/register',
            data=json.dumps(payload),
            content_type='application/json'
        )
        self.assertEqual(response.status_code, 201)
        self.assertTrue(UserProfile.objects.filter(username='new_customer').exists())

    def test_register_gardener_success(self):
        payload = {
            'username': 'new_gardener',
            'password': 'pass123',
            'name': 'New Gardener',
            'email': 'newgardener@example.com',
            'date_of_birth': '1993-08-20',
            'role': 'gardener'
        }
        response = self.client.post(
            '/api/auth/register',
            data=json.dumps(payload),
            content_type='application/json'
        )
        self.assertEqual(response.status_code, 201)
        self.assertTrue(UserProfile.objects.filter(username='new_gardener').exists())

    def test_register_customer_duplicate_username_rejected(self):
        payload = {
            'username': 'existing_customer',
            'password': 'pass123',
            'name': 'Another Customer',
            'email': 'another@example.com',
            'date_of_birth': '1995-05-15',
            'role': 'customer'
        }
        response = self.client.post(
            '/api/auth/register',
            data=json.dumps(payload),
            content_type='application/json'
        )
        self.assertEqual(response.status_code, 400)
        data = json.loads(response.content)
        self.assertIn('already taken', data.get('error', ''))

    def test_register_gardener_duplicate_username_case_insensitive_rejected(self):
        payload = {
            'username': 'EXISTING_GARDENER',
            'password': 'pass123',
            'name': 'Duplicate Gardener',
            'email': 'dupgardener@example.com',
            'date_of_birth': '1995-05-15',
            'role': 'gardener'
        }
        response = self.client.post(
            '/api/auth/register',
            data=json.dumps(payload),
            content_type='application/json'
        )
        self.assertEqual(response.status_code, 400)
        data = json.loads(response.content)
        self.assertIn('already taken', data.get('error', ''))


class OrderDeliveredTestCase(TestCase):
    def setUp(self):
        self.client = Client()
        from .models import Order
        self.order = Order.objects.create(
            id='ord-test-101',
            customer='Commander Alex Rivera',
            customer_phone='555-0192',
            garden_id='g-zen-01',
            garden_name='Zen Bio Dome',
            gardener_name='Master Kenji',
            product_name='Levitating Bonsai',
            address='Orbital Sector 7',
            total=149.00,
            status='Order Packed',
            gardener_note='Packed with safety foam'
        )

    def test_gardener_marks_order_as_delivered(self):
        payload = {
            'status': 'Order Delivered',
            'gardenerNote': 'Successfully delivered & calibrated magnetic levitation base'
        }
        response = self.client.patch(
            f'/api/orders/{self.order.id}/status',
            data=json.dumps(payload),
            content_type='application/json'
        )
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content)
        self.assertEqual(data['status'], 'Order Delivered')
        self.assertEqual(data['gardenerNote'], 'Successfully delivered & calibrated magnetic levitation base')

        # Verify order in GET /api/orders shows delivered status for customer page update
        get_resp = self.client.get('/api/orders')
        self.assertEqual(get_resp.status_code, 200)
        orders = json.loads(get_resp.content)
        target_order = next((o for o in orders if o['id'] == 'ord-test-101'), None)
        self.assertIsNotNone(target_order)
        self.assertEqual(target_order['status'], 'Order Delivered')
        self.order.refresh_from_db()
        self.assertEqual(self.order.status, 'Order Delivered')
        for key in ('customer', 'customerPhone', 'productName', 'address', 'total'):
            self.assertEqual(target_order[key], data[key])

    def test_delivery_preserves_items_for_order_id_with_hash(self):
        from urllib.parse import quote
        from .models import OrderItem
        self.order.id = '#PK-TEST-1001'
        self.order.save()
        OrderItem.objects.create(
            order=self.order, product_name='Levitating Bonsai', price=74.50, quantity=2
        )
        response = self.client.patch(
            f'/api/orders/{quote(self.order.id, safe="")}/status',
            data=json.dumps({'status': 'Order Delivered'}),
            content_type='application/json'
        )
        self.assertEqual(response.status_code, 200)
        self.order.refresh_from_db()
        self.assertEqual(self.order.status, 'Order Delivered')
        saved = response.json()
        self.assertEqual(saved['customerPhone'], '555-0192')
        self.assertEqual(saved['address'], 'Orbital Sector 7')
        self.assertEqual(saved['items'][0]['productName'], 'Levitating Bonsai')
        self.assertEqual(saved['items'][0]['quantity'], 2)

    def test_delivered_page_url_routes(self):
        for route in ['/delivered/', '/delivered-orders/', '/gardener/delivered/', '/?tab=delivered-orders']:
            response = self.client.get(route)
            self.assertEqual(response.status_code, 200)
            content = response.content.decode('utf-8')
            self.assertIn('admin-panel-delivered-orders', content)
            self.assertIn('Delivered Page', content)

    def test_delivered_orders_database_retrieval_and_fields(self):
        from .models import Order
        delivered_order = Order.objects.create(
            id='#PK-DELIV-909',
            date='2026-10-14 12:00',
            customer='Botanist Jane',
            customer_phone='+1 555-0199',
            garden_id='g-plantiko-01',
            garden_name='Plantiko Bio-Garden',
            gardener_name='Master Kenji',
            product_name='Floating Monstera Deliciosa',
            address='Bio-Sphere Lab 4, Level 2',
            total=189.00,
            status='Order Delivered'
        )
        response = self.client.get('/api/orders')
        self.assertEqual(response.status_code, 200)
        orders = json.loads(response.content)
        found = next((o for o in orders if o['id'] == '#PK-DELIV-909'), None)
        self.assertIsNotNone(found)
        self.assertEqual(found['customer'], 'Botanist Jane')
        self.assertEqual(found['productName'], 'Floating Monstera Deliciosa')
        self.assertEqual(found['address'], 'Bio-Sphere Lab 4, Level 2')
        self.assertEqual(found['total'], 189.00)
        self.assertEqual(found['date'], '2026-10-14 12:00')
        self.assertEqual(found['status'], 'Order Delivered')



class AuthLoginTestCase(TestCase):
    def setUp(self):
        self.client = Client()
        UserProfile.objects.create(
            username='john_doe',
            password='SecretPassword123',
            name='John Doe',
            email='john@example.com',
            role='customer'
        )

    def test_login_success_with_username(self):
        payload = {'username': 'john_doe', 'password': 'SecretPassword123'}
        response = self.client.post('/api/auth/login', data=json.dumps(payload), content_type='application/json')
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content)
        self.assertTrue(data.get('success'))
        self.assertEqual(data['user']['username'], 'john_doe')

    def test_login_success_with_email(self):
        payload = {'username': 'john@example.com', 'password': 'SecretPassword123'}
        response = self.client.post('/api/auth/login', data=json.dumps(payload), content_type='application/json')
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content)
        self.assertTrue(data.get('success'))
        self.assertEqual(data['user']['username'], 'john_doe')

    def test_login_wrong_password_fails(self):
        payload = {'username': 'john_doe', 'password': 'WrongPassword'}
        response = self.client.post('/api/auth/login', data=json.dumps(payload), content_type='application/json')
        self.assertEqual(response.status_code, 401)
        data = json.loads(response.content)
        self.assertIn('error', data)

    def test_login_nonexistent_user_fails(self):
        payload = {'username': 'ghost_user', 'password': 'SomePassword'}
        response = self.client.post('/api/auth/login', data=json.dumps(payload), content_type='application/json')
        self.assertEqual(response.status_code, 401)


class CartWishlistOrderTestCase(TestCase):
    def setUp(self):
        self.client = Client()
        from .models import UserProfile, Product
        self.user = UserProfile(
            username='test_buyer',
            name='Test Buyer',
            email='buyer@test.com',
            role='customer'
        )
        self.user.set_password('password123')
        self.user.save()

        self.product = Product.objects.create(
            id='pk-test-01',
            name='Test Levitating Monstera',
            category='indoor',
            price=150.00
        )

    def test_auth_me_and_logout(self):
        # Login
        login_resp = self.client.post(
            '/api/auth/login',
            data=json.dumps({'username': 'test_buyer', 'password': 'password123'}),
            content_type='application/json'
        )
        self.assertEqual(login_resp.status_code, 200)

        # Me check
        me_resp = self.client.get('/api/auth/me')
        self.assertEqual(me_resp.status_code, 200)
        self.assertTrue(json.loads(me_resp.content)['authenticated'])

        # Logout
        logout_resp = self.client.post('/api/auth/logout')
        self.assertEqual(logout_resp.status_code, 200)

        # Me check post logout
        me_resp2 = self.client.get('/api/auth/me')
        self.assertEqual(me_resp2.status_code, 401)

    def test_dedicated_logout_button_elements_rendered(self):
        # When logged in as buyer
        self.client.post(
            '/api/auth/login',
            data=json.dumps({'username': 'test_buyer', 'password': 'password123'}),
            content_type='application/json'
        )
        resp = self.client.get('/')
        self.assertEqual(resp.status_code, 200)
        html = resp.content.decode('utf-8')
        self.assertIn('id="logout-nav-btn"', html)
        self.assertIn('Logout', html)
        self.assertIn('id="admin-logout-btn"', html)

    def test_cart_and_wishlist_api(self):
        # Login
        self.client.post('/api/auth/login', data=json.dumps({'username': 'test_buyer', 'password': 'password123'}), content_type='application/json')

        # Add item to cart
        cart_resp = self.client.post('/api/cart', data=json.dumps({'productId': 'pk-test-01', 'quantity': 2}), content_type='application/json')
        self.assertEqual(cart_resp.status_code, 200)

        # Fetch cart
        get_cart = self.client.get('/api/cart')
        self.assertEqual(get_cart.status_code, 200)
        cart_data = json.loads(get_cart.content)
        self.assertEqual(len(cart_data), 1)
        self.assertEqual(cart_data[0]['quantity'], 2)

        # Add item to wishlist
        wish_resp = self.client.post('/api/wishlist', data=json.dumps({'productId': 'pk-test-01'}), content_type='application/json')
        self.assertEqual(wish_resp.status_code, 201)

        # Fetch wishlist
        get_wish = self.client.get('/api/wishlist')
        self.assertEqual(get_wish.status_code, 200)
        wish_data = json.loads(get_wish.content)
        self.assertEqual(len(wish_data), 1)

    def test_order_placement_creates_order_and_items(self):
        self.client.post('/api/auth/login', data=json.dumps({'username': 'test_buyer', 'password': 'password123'}), content_type='application/json')
        self.client.post('/api/cart', data=json.dumps({'productId': 'pk-test-01', 'quantity': 1}), content_type='application/json')

        order_payload = {
            'id': '#PK-TEST-9999',
            'customer': 'Test Buyer',
            'customerPhone': '1234567890',
            'address': '123 Floating St',
            'subtotal': 150.00,
            'shippingFee': 0.00,
            'discount': 0.00,
            'total': 150.00,
            'itemsCount': 1,
            'paymentMethod': 'UPI',
            'items': [
                {'productId': 'pk-test-01', 'productName': 'Test Levitating Monstera', 'price': 150.00, 'quantity': 1}
            ]
        }

        response = self.client.post('/api/orders', data=json.dumps(order_payload), content_type='application/json')
        self.assertEqual(response.status_code, 201)
        data = json.loads(response.content)
        self.assertEqual(data['id'], '#PK-TEST-9999')
        self.assertEqual(len(data['items']), 1)

        # Verify DB cart cleared
        get_cart = self.client.get('/api/cart')
        self.assertEqual(len(json.loads(get_cart.content)), 0)


class ProductDeactivationTestCase(TestCase):
    def setUp(self):
        self.client = Client()
        from .models import Product, Order, OrderItem
        self.product = Product.objects.create(
            id='pk-deact-01',
            name='Floating Quantum Fern',
            category='indoor',
            price=120.00,
            stock=15,
            badge='Quantum Lock',
            is_active=True
        )

        self.order = Order.objects.create(
            id='#ORD-DEACT-01',
            customer='Botanical Explorer',
            customer_phone='9876543210',
            product_name='Floating Quantum Fern',
            total=240.00,
            items_count=2,
            status='Order Delivered'
        )

        OrderItem.objects.create(
            order=self.order,
            product=self.product,
            product_name='Floating Quantum Fern',
            price=120.00,
            quantity=2
        )

    def test_deactivate_product_endpoint(self):
        # Admin clicks deactivate -> POST to /api/products/<id>/deactivate
        resp = self.client.post(f'/api/products/{self.product.id}/deactivate')
        self.assertEqual(resp.status_code, 200)
        data = json.loads(resp.content)
        self.assertTrue(data.get('success'))
        self.assertFalse(data['product']['isActive'])

        # Verify product still exists in DB (soft-deactivated, not permanently removed)
        self.product.refresh_from_db()
        self.assertFalse(self.product.is_active)

    def test_reactivate_product_endpoint(self):
        self.product.is_active = False
        self.product.save()

        resp = self.client.post(f'/api/products/{self.product.id}/activate')
        self.assertEqual(resp.status_code, 200)
        data = json.loads(resp.content)
        self.assertTrue(data.get('success'))
        self.assertTrue(data['product']['isActive'])

        self.product.refresh_from_db()
        self.assertTrue(self.product.is_active)

    def test_delete_http_method_soft_deactivates(self):
        # DELETE method should soft-deactivate instead of hard deleting
        resp = self.client.delete(f'/api/products/{self.product.id}')
        self.assertEqual(resp.status_code, 200)

        # Still exists in DB with is_active = False
        self.product.refresh_from_db()
        self.assertFalse(self.product.is_active)

    def test_products_api_active_only_filter_for_customer_page(self):
        from .models import Product
        Product.objects.create(
            id='pk-active-02',
            name='Active Bonsai',
            category='outdoor',
            price=200.00,
            is_active=True
        )
        self.product.is_active = False
        self.product.save()

        # Customer query (active_only=true)
        resp_cust = self.client.get('/api/products?active_only=true')
        self.assertEqual(resp_cust.status_code, 200)
        cust_prods = json.loads(resp_cust.content)
        ids = [p['id'] for p in cust_prods]
        self.assertNotIn(self.product.id, ids)
        self.assertIn('pk-active-02', ids)

        # Admin query (all products)
        resp_all = self.client.get('/api/products')
        self.assertEqual(resp_all.status_code, 200)
        all_prods = json.loads(resp_all.content)
        all_ids = [p['id'] for p in all_prods]
        self.assertIn(self.product.id, all_ids)
        self.assertIn('pk-active-02', all_ids)

    def test_product_history_preserves_previous_data_and_orders(self):
        # Deactivate product
        self.client.post(f'/api/products/{self.product.id}/deactivate')

        # Admin fetches plant history and previous data
        resp = self.client.get(f'/api/products/{self.product.id}/history')
        self.assertEqual(resp.status_code, 200)
        data = json.loads(resp.content)

        self.assertTrue(data.get('success'))
        self.assertEqual(data['product']['id'], self.product.id)
        self.assertEqual(data['product']['name'], 'Floating Quantum Fern')
        self.assertFalse(data['product']['isActive'])
        self.assertEqual(data['stats']['status'], 'deactivated')
        self.assertEqual(data['stats']['totalOrders'], 1)
        self.assertEqual(data['stats']['totalUnitsSold'], 2)
        self.assertEqual(data['stats']['totalRevenue'], 240.00)

        # Verify historical order item preserved
        history = data['history']
        self.assertEqual(len(history), 1)
        self.assertEqual(history[0]['orderId'], '#ORD-DEACT-01')
        self.assertEqual(history[0]['customer'], 'Botanical Explorer')
        self.assertEqual(history[0]['quantity'], 2)
        self.assertEqual(history[0]['amount'], 240.00)

    def test_order_placement_deducts_plant_stock(self):
        from .models import Product
        self.product.stock = 10
        self.product.save()

        order_data = {
            "id": "#ORD-STOCK-01",
            "date": "2026-11-25",
            "customer": "Test Buyer",
            "customerPhone": "9876543210",
            "address": "123 Green Way, Neo Tokyo",
            "total": 360.00,
            "itemsCount": 3,
            "paymentMethod": "CARD",
            "paymentDetails": "VISA ending in 4242",
            "paymentStatus": "Paid & Verified",
            "transactionRef": "TXN-TEST-123",
            "status": "Order Placed",
            "items": [
                {
                    "productId": self.product.id,
                    "productName": self.product.name,
                    "price": float(self.product.price),
                    "quantity": 3
                }
            ]
        }
        resp = self.client.post('/api/orders', data=json.dumps(order_data), content_type='application/json')
        self.assertEqual(resp.status_code, 201)

        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 7)

    def test_order_placement_stock_capped_at_zero(self):
        from .models import Product
        self.product.stock = 2
        self.product.save()

        order_data = {
            "id": "#ORD-STOCK-02",
            "date": "2026-11-25",
            "customer": "Bulk Buyer",
            "customerPhone": "9876543210",
            "address": "456 Solar Blvd",
            "total": 600.00,
            "itemsCount": 5,
            "paymentMethod": "UPI",
            "paymentDetails": "UPI: buyer@okhdfc",
            "paymentStatus": "Paid & Verified",
            "transactionRef": "TXN-TEST-456",
            "status": "Order Placed",
            "items": [
                {
                    "productId": self.product.id,
                    "productName": self.product.name,
                    "price": float(self.product.price),
                    "quantity": 5
                }
            ]
        }
        resp = self.client.post('/api/orders', data=json.dumps(order_data), content_type='application/json')
        self.assertEqual(resp.status_code, 201)

        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 0)

    def test_product_patch_stock_and_price_update(self):
        resp = self.client.patch(
            f'/api/products/{self.product.id}',
            data=json.dumps({'price': 199.50, 'stock': 25}),
            content_type='application/json'
        )
        self.assertEqual(resp.status_code, 200)

        self.product.refresh_from_db()
        self.assertEqual(float(self.product.price), 199.50)
        self.assertEqual(self.product.stock, 25)

    def test_register_any_age_allowed_under_25(self):
        # Under 25 (e.g. age 20 in 2026 -> born 2006) can register
        payload = {
            'username': 'young_user',
            'password': 'pass123',
            'name': 'Young User',
            'email': 'young@example.com',
            'date_of_birth': '2006-01-01',
            'role': 'customer'
        }
        response = self.client.post(
            '/api/auth/register',
            data=json.dumps(payload),
            content_type='application/json'
        )
        self.assertEqual(response.status_code, 201)
        data = json.loads(response.content)
        self.assertTrue(data.get('success'))
        self.assertFalse(data.get('can_login'))
        self.assertTrue(UserProfile.objects.filter(username='young_user').exists())

        # But login is rejected because age < 25
        login_resp = self.client.post(
            '/api/auth/login',
            data=json.dumps({'email': 'young@example.com', 'password': 'pass123'}),
            content_type='application/json'
        )
        self.assertEqual(login_resp.status_code, 403)
        self.assertIn('between 25 and 40', json.loads(login_resp.content).get('error', ''))

    def test_register_any_age_allowed_over_40(self):
        # Over 40 (e.g. age 46 in 2026 -> born 1980) can register
        payload = {
            'username': 'senior_user',
            'password': 'pass123',
            'name': 'Senior User',
            'email': 'senior@example.com',
            'date_of_birth': '1980-01-01',
            'role': 'customer'
        }
        response = self.client.post(
            '/api/auth/register',
            data=json.dumps(payload),
            content_type='application/json'
        )
        self.assertEqual(response.status_code, 201)
        data = json.loads(response.content)
        self.assertTrue(data.get('success'))
        self.assertFalse(data.get('can_login'))
        self.assertTrue(UserProfile.objects.filter(username='senior_user').exists())

        # But login is rejected because age > 40
        login_resp = self.client.post(
            '/api/auth/login',
            data=json.dumps({'email': 'senior@example.com', 'password': 'pass123'}),
            content_type='application/json'
        )
        self.assertEqual(login_resp.status_code, 403)
        self.assertIn('between 25 and 40', json.loads(login_resp.content).get('error', ''))

    def test_register_future_dob_rejected(self):
        payload = {
            'username': 'future_user',
            'password': 'pass123',
            'name': 'Future User',
            'email': 'future@example.com',
            'date_of_birth': '2099-01-01',
            'role': 'customer'
        }
        response = self.client.post(
            '/api/auth/register',
            data=json.dumps(payload),
            content_type='application/json'
        )
        self.assertEqual(response.status_code, 400)
        data = json.loads(response.content)
        self.assertIn('future', data.get('error', '').lower())

    def test_register_missing_dob_rejected(self):
        payload = {
            'username': 'no_dob_user',
            'password': 'pass123',
            'name': 'No Dob User',
            'email': 'nodob@example.com',
            'role': 'customer'
        }
        response = self.client.post(
            '/api/auth/register',
            data=json.dumps(payload),
            content_type='application/json'
        )
        self.assertEqual(response.status_code, 400)

    def test_login_allowed_for_age_between_25_and_40(self):
        from datetime import date
        user = UserProfile.objects.create(
            username='valid_age_user',
            name='Valid Age User',
            email='validage@example.com',
            date_of_birth=date(1996, 5, 10),
            role='customer'
        )
        user.set_password('pass123')
        user.save()

        response = self.client.post(
            '/api/auth/login',
            data=json.dumps({'email': 'validage@example.com', 'password': 'pass123'}),
            content_type='application/json'
        )
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content)
        self.assertTrue(data.get('success'))

    def test_login_rejected_for_user_under_25(self):
        from datetime import date
        user = UserProfile.objects.create(
            username='underage_login_user',
            name='Underage Login',
            email='underage@example.com',
            date_of_birth=date(2007, 1, 1),
            role='customer'
        )
        user.set_password('pass123')
        user.save()

        response = self.client.post(
            '/api/auth/login',
            data=json.dumps({'email': 'underage@example.com', 'password': 'pass123'}),
            content_type='application/json'
        )
        self.assertEqual(response.status_code, 403)
        data = json.loads(response.content)
        self.assertIn('Only users aged between 25 and 40', data.get('error', ''))

    def test_login_rejected_for_user_over_40(self):
        from datetime import date
        user = UserProfile.objects.create(
            username='overage_login_user',
            name='Overage Login',
            email='overage@example.com',
            date_of_birth=date(1975, 1, 1),
            role='customer'
        )
        user.set_password('pass123')
        user.save()

        response = self.client.post(
            '/api/auth/login',
            data=json.dumps({'email': 'overage@example.com', 'password': 'pass123'}),
            content_type='application/json'
        )
        self.assertEqual(response.status_code, 403)
        data = json.loads(response.content)
        self.assertIn('Only users aged between 25 and 40', data.get('error', ''))







