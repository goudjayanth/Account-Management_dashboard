from django.urls import path
from .views import RegisterView, LoginView, UserDetailView, AddPurchaseView, PurchasesView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('user/<int:user_id>/', UserDetailView.as_view(), name='user-detail'),
    path('purchases/add/<int:user_id>/', AddPurchaseView.as_view(), name='add-purchase'),
    path('purchases/<int:user_id>/', PurchasesView.as_view(), name='user-purchases'),
]
