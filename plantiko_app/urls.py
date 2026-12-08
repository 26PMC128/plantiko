from django.urls import path
from . import views

urlpatterns = [
    path('', views.index_view, name='index'),
    path('login/', views.login_view, name='login'),
    path('register/', views.register_view, name='register'),
    path('logout/', views.logout_view, name='logout'),
    path('delivered/', views.delivered_orders_view, name='delivered_orders'),
    path('delivered-orders/', views.delivered_orders_view, name='delivered_orders_alt'),
    path('gardener/delivered/', views.delivered_orders_view, name='gardener_delivered'),
    path('deactivated/', views.deactivated_plants_view, name='deactivated_plants'),
    path('deactivated-plants/', views.deactivated_plants_view, name='deactivated_plants_alt'),
    path('gardener/deactivated/', views.deactivated_plants_view, name='gardener_deactivated'),
    path('api/health', views.health_check_api, name='health_check_api'),
    path('api/gardens', views.gardens_api, name='gardens_api'),
    path('api/gardens/<str:garden_id>', views.garden_detail_api, name='garden_detail_api'),
    path('api/products', views.products_api, name='products_api'),
    path('api/products/<str:product_id>', views.product_detail_api, name='product_detail_api'),
    path('api/products/<str:product_id>/deactivate', views.product_deactivate_api, name='product_deactivate_api'),
    path('api/products/<str:product_id>/activate', views.product_activate_api, name='product_activate_api'),
    path('api/products/<str:product_id>/history', views.product_history_api, name='product_history_api'),
    path('api/orders', views.orders_api, name='orders_api'),
    path('api/orders/<str:order_id>/status', views.order_status_api, name='order_status_api'),
    path('api/auth/register', views.auth_register_api, name='auth_register_api'),
    path('api/auth/login', views.auth_login_api, name='auth_login_api'),
    path('api/auth/logout', views.auth_logout_api, name='auth_logout_api'),
    path('api/auth/me', views.auth_me_api, name='auth_me_api'),
    path('api/auth/profile', views.auth_profile_api, name='auth_profile_api'),
    path('api/analytics/gardener', views.gardener_analytics_api, name='gardener_analytics_api'),
    path('api/users', views.users_api, name='users_api'),
    path('api/cart', views.cart_api, name='cart_api'),
    path('api/cart/<str:product_id>', views.cart_detail_api, name='cart_detail_api'),
    path('api/wishlist', views.wishlist_api, name='wishlist_api'),
    path('api/wishlist/<str:product_id>', views.wishlist_detail_api, name='wishlist_detail_api'),
]


