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




