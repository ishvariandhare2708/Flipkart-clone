"""
URL configuration for ecomm project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path

from ecommapp.views import Get_orders_by_customer_email, Get_single_order_by_Id, add_product  ,ProductList,addBook, addProduct, addUser, addorderhistory, deleteBook,  deleteProduct, deleteUser, deleteorderhistory, get_product_in, get_products, getAllBook, getAllProducts, getAllUser, getBook, getMinprice, getProduct, getProductbyname, getProductbypricerange, getallorder, getexpensiveProduct, getlowstockProduct, getMaxprice, login, register, searchProductbyquantity, updateBook, updateProduct,updateUser,getUser

urlpatterns = [
    path('admin/', admin.site.urls),
    path ('addUser/',addUser),
    path('getAllUser/',getAllUser),
    path('getUser/<username>/',getUser),
    path('updateUser/',updateUser),
    path ('deleteUser/<userfromclient>',deleteUser),
    path ('addBook/',addBook),
    path('getAllBook/',getAllBook),
    path('getBook/<book_name>/',getBook),
    path('updateBook/',updateBook),
    path ('deleteBook/<bookfromclient>',deleteBook),
    path('addProduct/', addProduct),
    path('getAllProducts/',getAllProducts),
    path('getProduct/<product_id>/',getProduct),
    path ('getProductbyname/<product_name>/',getProductbyname),
   path('getProductbypricerange/<int:price>/', getProductbypricerange),
   path('searchProductbyquantity/<quantity>',searchProductbyquantity),
   path('getlowstockProduct/<quantity>/',getlowstockProduct),
   path('getexpensiveProduct/<price>/',getexpensiveProduct),
   path('getMaxprice/<int:price>/',getMaxprice),
   path('updateProduct/',updateProduct),
   path('deleteProduct/<id>/',deleteProduct),
   path('getMinprice/<int:price>/',getMinprice),
   path('get_product_in/<min>/<max>/',get_product_in),
   path('getallorder/',getallorder),
   path('addorderhistory/',addorderhistory),
   path('deleteorderhistory/<int:id>/', deleteorderhistory),
   path('Get_single_order_by_Id/<oerder_id>/',Get_single_order_by_Id),
   path('Get_orders_by_customer_email/<customer_email>/',Get_orders_by_customer_email),
   path('get_products/',get_products),
   path('add_product/',add_product),
   path('products/',ProductList.as_view() ,name='product-list'),
   path('register/',register),
   path('login/',login),
]


   