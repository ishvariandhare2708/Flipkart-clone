import datetime
from django.shortcuts import render

# Create your views here.

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.views import APIView

from ecommapp.models import Bookinfo, OrderHistory, Product, UserData
from ecommapp.serializers import ProductSerializer, UserDataSerializer
from rest_framework import status

@api_view(['GET'])
def getAllUser(request):
   queryset=UserData.objects.all().values()
   listofusers=list(queryset)
   return Response(listofusers)

@api_view(['GET'])
def getUser(request,username):
   userfromdb=UserData.objects.get(username=username)
   response=Response({'username':userfromdb.username,
                      'password':userfromdb.password,
                      'mobno':userfromdb.mobno})
   return response

@api_view(['post'])
def addUser(request):
   print(request.data)
   userfromclint=request.data
   UserData.objects.create(username=userfromclint['username'],
                           password=userfromclint['password'],
                           mobno=userfromclint['mobno'])
   response=Response(userfromclint)
   return (response)

@api_view(['PUT'])
def updateUser(request):
   dictionary=request.data
   userfromdb=UserData.objects.get(username=dictionary["username"])
   userfromdb.password=dictionary["password"]
   userfromdb.mobno=dictionary["mobno"]
   userfromdb.save()
   return Response(dictionary)

@api_view(['DELETE'])
def deleteUser(request,userfromclient):

   try:
       User=UserData.objects.filter(username=userfromclient)
       if User.exists():
          User.delete()
          return Response({'message':'record deleted'})
       else:
          return Response({'message':'Record not found'})

   except Exception as e:
      return Response({'message':'some error occur'})    
   

@api_view(['GET'])
def getAllBook(request):
   BI=Bookinfo.objects.all().values()
   listofbooks=list(BI)
   return Response(listofbooks)

@api_view(['GET'])
def getBook(request,book_name):
   bookfromclint=Bookinfo.objects.get(book_name=book_name)
   response=Response({'book_name':bookfromclint.book_name,
                      'author': bookfromclint.author,
                      'price':bookfromclint.price,
                      'stock':bookfromclint.stock,
                      'category':bookfromclint.category})
   
   return (response)

@api_view(['POST'])
def addBook(request):
   print(request.data)
   bookfromclint=request.data
   Bookinfo.objects.create(book_name=bookfromclint['book_name'],
                           author=bookfromclint['author'],
                           price=bookfromclint['price'],
                           stock=bookfromclint['stock'],
                           category=bookfromclint['category'])
   
   response=Response(bookfromclint)
   return response
 

@api_view(['PUT'])
def updateBook(request):
  dic=request.data 
  bookfromclint=Bookinfo.objects.get(book_name=dic["book_name"])
  bookfromclint.author=dic['author']
  bookfromclint.price=dic['price']
  bookfromclint.stock=dic['stock']
  bookfromclint.category=dic['category']
  bookfromclint.save()
  return Response(dic)


@api_view(['DELETE'])
def deleteBook(request,bookfromclient):

   try:
       Book=Bookinfo.objects.filter(book_name=bookfromclient)
       if Book.exists():
          Book.delete()
          return Response({'message':'record deleted'})
       else:
          return Response({'message':'Record not found'})

   except Exception as e:
      return Response({'message':'some error occur'}) 

 

#product
@api_view(['POST'])
def addProduct(request):
   data=request.data
   Product.objects.create(
      product_name=data['product_name'],
      quantity=data['quantity'],
      price=data['price'],
      image_url=data['image_url']
   )

   return Response({'message':'product added successfully'},status=201)

@api_view(['GET'])
def getAllProducts(request):
   products=Product.objects.all()
   data=[
      {
         'product_id':p.product_id,
         'product_name':p.product_name,
         'quantity':p.quantity,
         'price':p.price,
         'image_url':p.image_url
      }for p in products
   ]
   return Response(data)

@api_view(['GET'])
def getProduct(request, product_id):
    try:
        product = Product.objects.get(product_id=product_id)
        data = {
            'product_id': product.product_id,
            'product_name': product.product_name,
            'quantity': product.quantity,
            'price': product.price,
            'image_url': product.image_url
        }
        return Response(data)
    except Product.DoesNotExist:
        return Response({'error': 'Product not found'}, status=404)


@api_view(['GET'])
def getProductbyname(request, product_name):
    try:
        product = Product.objects.get(product_name=product_name)
        data = {
            'product_id': product.product_id,
            'product_name': product.product_name,
            'quantity': product.quantity,
            'price': product.price,
            'image_url': product.image_url
        }
        return Response(data)
    except Product.DoesNotExist:
        return Response({'error': 'Product not found'}, status=404)
    

@api_view(['GET'])
def  getProductbypricerange(request,price):
   try:
      price=float(price)
      products=Product.objects.filter(price__lte=price)
      if not products:
            return Response({'error': 'No products found in this price range'}, status=404)
      data =[

       {
            'product_id': i.product_id,
            'product_name': i.product_name,
            'quantity': i.quantity,
            'price': i.price,
            'image_url': i.image_url
        }
        for i in products

      ]
      return Response(data)
   except Exception as e:
        return Response({'error': str(e)}, status=500)
    


@api_view(['GET'])
def searchProductbyquantity(request, quantity):
    try:
        product = Product.objects.get(quantity=quantity)
        data = {
            'product_id': product.product_id,
            'product_name': product.product_name,
            'quantity': product.quantity,
            'price': product.price,
            'image_url': product.image_url
        }
        return Response(data)
    except Product.DoesNotExist:
        return Response({'error': 'Product not found'}, status=404)

@api_view(['GET'])
def getlowstockProduct(request,quantity):
   try:
      products=Product.objects.filter(quantity__lte=quantity)
      if not products:
            return Response({'error': 'No products found in this price range'}, status=404)
   
      data =[

       {
            'product_id': i.product_id,
            'product_name': i.product_name,
            'quantity': i.quantity,
            'price': i.price,
            'image_url': i.image_url
        }
        for i in products

      ]
      return Response(data)
   except Exception as e:
        return Response({'error': str(e)}, status=500)
   

@api_view(['GET'])
def getexpensiveProduct(request,price):
    try:
        products=Product.objects.filter(price__gt=price)
        if not products:
            return Response({'error': 'No products found in this price range'}, status=404)
        
        data =[

       {
            'product_id': i.product_id,
            'product_name': i.product_name,
            'quantity': i.quantity,
            'price': i.price,
            'image_url': i.image_url
        }
        for i in products

      ]
        return Response(data)
    except Exception as e:
        return Response({'error': str(e)}, status=500)

@api_view(['GET'])
def getMaxprice(request,price):
    try:
        max_price = float(price)
        products = Product.objects.filter(price__gt=max_price)
        if not products.exists():
            return Response({'error': 'No products found in this price range'}, status=404)
        
        data =[

       {
            'product_id': i.product_id,
            'product_name': i.product_name,
            'quantity': i.quantity,
            'price': i.price,
            'image_url': i.image_url
        }
        for i in products

      ]
        return Response(data)
    except Exception as e:
        return Response({'error': str(e)}, status=500)
    

@api_view(['GET'])
def getMinprice(request,price):
    try:
        min_price = float(price)
        products = Product.objects.filter(price__lte=min_price)
        if not products.exists():
            return Response({'error': 'No products found in this price range'}, status=404)
        
        data =[

       {
            'product_id': i.product_id,
            'product_name': i.product_name,
            'quantity': i.quantity,
            'price': i.price,
            'image_url': i.image_url
        }
        for i in products

      ]
        return Response(data)
    except Exception as e:
        return Response({'error': str(e)}, status=500)
    

@api_view(['GET'])
def get_product_in(request,min,max):
    try:
        product=Product.objects.filter(price__gte=min,price__lte=max)
        product_list=list(product.values())
        if product_list:
            return Response(product_list)
        else:
            return Response("product not found")
    except Exception as e :
        return Response(f"error: {str(e)}")

@api_view(['PUT'])
def updateProduct(request):
    data=request.data
    try:
        product=Product.objects.get(product_id=data['product_id'])
        product.product_name=data['product_name']
        product.quantity=data['quantity']
        product.price=data['price']
        product.image_url=data.get('image_url',product.image_url)
        product.save()
        return Response({'message':'product updated successfully'})
    except product.DoesNotExist:
        return Response({'error':'product not found'},status=404)
    

@api_view(['DELETE'])
def deleteProduct(request,product_id):

   try:
       product=Product.objects.filter(product_id=product_id)
       if product.exists():
          product.delete()
          return Response({'message':'record deleted'})
       else:
          return Response({'message':'Record not found'})

   except Exception as e:
      return Response({'message':'some error occur'})
   





@api_view(['GET'])
def getallorder(request):
    orders = OrderHistory.objects.all()
    data = [
        {
            'order_id': p.order_id,
            'customer_name': p.customer_name,
            'customer_email': p.customer_email,
            'product': p.product.product_name,
            'quantity': p.quantity,
            'total_price': p.total_price,
            'order_date': p.order_date,
            'status': p.status,
        }
        for p in orders
    ]
    return Response(data)
   
@api_view(['POST'])
def addorderhistory(request):
    data = request.data
    print(data)
    try:
        # Get product using product_id from client request
        product_obj = Product.objects.get(product_id=data['product_id'])
        # Create order history record
        order = OrderHistory.objects.create(
            customer_name=data['customer_name'],
            customer_email=data['customer_email'],
            product=product_obj,        # FOREIGN KEY
            quantity=data['quantity'],
            total_price=data['total_price'],
            status=data['status']
            # order_date auto_now_add=True (no need to send)
        )
        return Response({
            "message": "Order created successfully",
            "order_id": order.order_id
        }, status=201)
    except Product.DoesNotExist:
        return Response({"error": "Invalid product_id"}, status=400)
    except Exception as e:
        return Response({"error": str(e)}, status=500)
    




@api_view(['GET'])
def Get_single_order_by_Id(request,order_id):
    try:
        order=OrderHistory.objects.all(order_id=order_id)

        data={
            'order_id':ord.id,
            'customer_name':ord.customer_name,
            'customer_email':ord.customer_email,
            'product':ord.product,
            'quantity':ord.quantity,
            'total_price':ord.total_price,
            'order_date':ord.order_date,
            'status':ord.status
        }
        return Response(data)
    except order.DoesNotExist:
        return Response({'error': 'Product not found'}, status=404)
    


@api_view(['GET'])
def Get_orders_by_customer_email(request,customer_email):
    try:
        order=OrderHistory.objects.all(customer_email=customer_email)

        data={
            'order_id':ord.id,
            'customer_name':ord.customer_name,
            'customer_email':ord.customer_email,
            'product':ord.product,
            'quantity':ord.quantity,
            'total_price':ord.total_price,
            'order_date':ord.order_date,
            'status':ord.status
        }
        return Response(data)
    except order.DoesNotExist:
        return Response({'error': 'Product not found'}, status=404)
    


    
@api_view(['DELETE'])
def deleteorderhistory(request, id):
    try:
        order = OrderHistory.objects.get(order_id=id)
        order.delete()
        return Response({"message": "Order deleted successfully!"})
    except OrderHistory.DoesNotExist:
        return Response({"error": "Order not found"}, status=404)
    
    
    



    

@api_view(['POST'])
def register(request):
    if UserData.objects.filter(username=request.data.get('username')).exists():
        return Response({'error':'username already taken'},
                        status=status.HTTP_400_BAD_REQUEST)
    serializer=UserDataSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({'message':'User registered successfully'},
                        status=status.HTTP_201_CREATED)
    return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def get_products(request):
    products=Product.objects.all()
    serializer=ProductSerializer(products,many=True)
    return Response(serializer.data)

@api_view(['POST'])
def add_product(request):
    serializer=ProductSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({'message':'Product added successfully'},
                        status=status.HTTP_201_CREATED)
    return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)

class ProductList(APIView):
    def get(self, request):
        products = Product.objects.all()
        serializer = ProductSerializer(products, many=True)
        return Response(serializer.data)

    

#@api_view(['POST'])
#def login(request):
 #   username=request.data.get('username')
  #  password=request.data.get('password')
#
 #   try:
  #      user=UserData.objects.get(username=username)
   #     if user.password==password:
    #        return Response({'message':f'Welcome(username)'})
     #   else:
      #      return Response({'error':'Invalid password'},
       #                     status=status.HTTP_401_UNAUTHORIZED)
#
 #   except UserData.DoesNotExist:
  #      return Response({'error':'user not found'},
   #                     status=status.HTTP_404_NOT_FOUND)


from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate
import json

@csrf_exempt
def login(request):
    if request.method == 'POST':
        data = json.loads(request.body)

        username = data.get('username')
        password = data.get('password')

        # 1) First check if admin (Django default admin)
        admin_user = authenticate(username=username, password=password)
        if admin_user is not None:
            if admin_user.is_staff or admin_user.is_superuser:
                return JsonResponse({
                    "message": "Login successful",
                    "role": "admin",
                     "username": admin_user.username,
                }, status=200)

        # 2) If not admin â†’ check in UserData table
        try:
            user = UserData.objects.get(username=username, password=password)

            return JsonResponse({
                "message": "Login successful",
                "role": "user",
                "username":user.username,
            }, status=200)

        except UserData.DoesNotExist:
            return JsonResponse({"error": "Invalid username or password"}, status=400)

    return JsonResponse({"error": "Invalid request method"}, status=405)

