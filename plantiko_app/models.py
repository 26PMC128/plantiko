from django.db import models
from django.contrib.auth.hashers import make_password, check_password

class Garden(models.Model):
    id = models.CharField(max_length=100, primary_key=True)
    name = models.CharField(max_length=255)
    owner = models.CharField(max_length=255)
    location = models.CharField(max_length=255)
    specialty = models.CharField(max_length=255)
    total_sales = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)
    plants_count = models.IntegerField(default=0)

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "owner": self.owner,
            "location": self.location,
            "specialty": self.specialty,
            "totalSales": float(self.total_sales),
            "plantsCount": self.plants_count,
        }

    def __str__(self):
        return self.name


class Product(models.Model):
    id = models.CharField(max_length=100, primary_key=True)
    name = models.CharField(max_length=255)
    garden_id = models.CharField(max_length=100, blank=True)
    garden_name = models.CharField(max_length=255, blank=True)
    gardener_name = models.CharField(max_length=255, blank=True)
    category = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    rating = models.FloatField(default=5.0)
    reviews_count = models.IntegerField(default=0)
    image = models.CharField(max_length=500, blank=True)
    badge = models.CharField(max_length=100, blank=True)
    light = models.CharField(max_length=100, blank=True)
    water = models.CharField(max_length=100, blank=True)
    pet = models.CharField(max_length=100, blank=True)
    dimensions = models.CharField(max_length=100, blank=True)
    levitation_stability = models.CharField(max_length=100, blank=True)
    stock = models.IntegerField(default=10)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "gardenId": self.garden_id,
            "gardenName": self.garden_name,
            "gardenerName": self.gardener_name,
            "category": self.category,
            "price": float(self.price),
            "stock": self.stock,
            "rating": self.rating,
            "reviewsCount": self.reviews_count,
            "image": self.image,
            "badge": self.badge,
            "light": self.light,
            "water": self.water,
            "pet": self.pet,
            "dimensions": self.dimensions,
            "levitationStability": self.levitation_stability,
            "description": self.description,
            "isActive": self.is_active,
            "is_active": self.is_active,
            "status": "active" if self.is_active else "deactivated",
        }

    def __str__(self):
        return self.name


class UserProfile(models.Model):
    username = models.CharField(max_length=100, primary_key=True)
    password = models.CharField(max_length=255)
    name = models.CharField(max_length=255)
    email = models.EmailField(blank=True)
    phone = models.CharField(max_length=50, blank=True)
    date_of_birth = models.DateField(null=True, blank=True)
    role = models.CharField(max_length=50, default='customer') # 'customer' or 'gardener'/'admin'
    garden_id = models.CharField(max_length=100, blank=True)
    garden_name = models.CharField(max_length=255, blank=True)
    points = models.IntegerField(default=100)
    status = models.CharField(max_length=50, default='active')

    def get_age(self):
        if not self.date_of_birth:
            return None
        from datetime import date
        today = date.today()
        return today.year - self.date_of_birth.year - (
            (today.month, today.day) < (self.date_of_birth.month, self.date_of_birth.day)
        )

    def is_age_eligible(self):
        age = self.get_age()
        if age is None:
            return True
        return 25 <= age <= 40

    def set_password(self, raw_password):
        self.password = make_password(raw_password)

    def check_password(self, raw_password):
        if not self.password:
            return False
        if self.password == raw_password:
            self.set_password(raw_password)
            self.save()
            return True
        return check_password(raw_password, self.password)

    def to_dict(self):
        return {
            "username": self.username,
            "name": self.name,
            "email": self.email,
            "phone": self.phone,
            "dateOfBirth": self.date_of_birth.strftime('%Y-%m-%d') if self.date_of_birth else None,
            "age": self.get_age(),
            "role": self.role,
            "gardenId": self.garden_id,
            "gardenName": self.garden_name,
            "points": self.points,
            "status": self.status,
        }

    def __str__(self):
        return f"{self.username} ({self.role})"


class Order(models.Model):
    id = models.CharField(max_length=100, primary_key=True)
    date = models.CharField(max_length=100, blank=True)
    customer_username = models.CharField(max_length=100, blank=True)
    customer = models.CharField(max_length=255)
    customer_phone = models.CharField(max_length=100, blank=True)
    garden_id = models.CharField(max_length=100, blank=True)
    garden_name = models.CharField(max_length=255, blank=True)
    gardener_name = models.CharField(max_length=255, blank=True)
    product_name = models.CharField(max_length=255)
    address = models.TextField(blank=True)
    subtotal = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    shipping_fee = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    discount = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    total = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    items_count = models.IntegerField(default=1)
    payment_method = models.CharField(max_length=100, default='Card')
    payment_details = models.CharField(max_length=255, blank=True)
    payment_status = models.CharField(max_length=100, default='Paid')
    transaction_ref = models.CharField(max_length=100, blank=True)
    status = models.CharField(max_length=100, default='Processing')
    gardener_note = models.TextField(blank=True, default='')

    def to_dict(self):
        items_list = [item.to_dict() for item in self.items.all()]
        return {
            "id": self.id,
            "date": self.date,
            "customerUsername": self.customer_username,
            "customer": self.customer,
            "customerPhone": self.customer_phone,
            "gardenId": self.garden_id,
            "gardenName": self.garden_name,
            "gardenerName": self.gardener_name,
            "productName": self.product_name,
            "address": self.address,
            "subtotal": float(self.subtotal),
            "shippingFee": float(self.shipping_fee),
            "discount": float(self.discount),
            "total": float(self.total),
            "itemsCount": self.items_count,
            "paymentMethod": self.payment_method,
            "paymentDetails": self.payment_details,
            "paymentStatus": self.payment_status,
            "transactionRef": self.transaction_ref,
            "status": self.status,
            "gardenerNote": self.gardener_note,
            "items": items_list,
        }

    def __str__(self):
        return f"Order {self.id} - {self.customer}"


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.SET_NULL, null=True, blank=True)
    product_name = models.CharField(max_length=255)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    quantity = models.IntegerField(default=1)

    def to_dict(self):
        return {
            "id": self.id,
            "productId": self.product_id if self.product else None,
            "productName": self.product_name,
            "price": float(self.price),
            "quantity": self.quantity,
            "total": float(self.price * self.quantity)
        }


class CartItem(models.Model):
    user = models.ForeignKey(UserProfile, on_delete=models.CASCADE, related_name='cart_items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.IntegerField(default=1)

    class Meta:
        unique_together = ('user', 'product')

    def to_dict(self):
        return {
            "product": self.product.to_dict(),
            "quantity": self.quantity
        }


class WishlistItem(models.Model):
    user = models.ForeignKey(UserProfile, on_delete=models.CASCADE, related_name='wishlist_items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE)

    class Meta:
        unique_together = ('user', 'product')

    def to_dict(self):
        return self.product.to_dict()

