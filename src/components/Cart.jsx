import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, addToCart, removeItemCompletely, clearCart } from '../redux/CartSlice';
import Header from './Header';

const Cart = () => {
  // const dispatch = useDispatch();
  // const { items, totalQuantity, totalAmount } = useSelector((state) => state.cart);

  // const handleIncreaseQuantity = (item) => {
  //   dispatch(addToCart(item));
  // };

  // const handleDecreaseQuantity = (id) => {
  //   dispatch(removeFromCart(id));
  // };

  // const handleRemoveItem = (id) => {
  //   dispatch(removeItemCompletely(id));
  // };

  // const handleClearCart = () => {
  //   if (window.confirm('Are you sure you want to clear your cart?')) {
  //     dispatch(clearCart());
  //   }
  // };

  // const shippingCost = totalAmount > 50 ? 0 : totalAmount > 0 ? 5.99 : 0;
  // const finalTotal = totalAmount + shippingCost;

  return (
    <>
      
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
            <p className="text-gray-600">
              {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>

          {items.length === 0 ? (
            // Empty Cart
            <div className="text-center py-16">
              <div className="mb-8">
                <i className="fas fa-shopping-cart text-6xl text-gray-300 mb-4"></i>
                <h2 className="text-2xl font-semibold text-gray-700 mb-2">Your cart is empty</h2>
                <p className="text-gray-500">Add some books to get started!</p>
              </div>
              <button 
                onClick={() => window.history.back()}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-8 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-6">
                {/* Clear Cart Button */}
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">Cart Items</h2>
                  <button
                    onClick={handleClearCart}
                    className="text-red-600 hover:text-red-800 font-medium transition-colors duration-200"
                  >
                    <i className="fas fa-trash mr-2"></i>
                    Clear Cart
                  </button>
                </div>

                {/* Cart Items List */}
                {items.map((item) => (
                  <div key={item.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      {/* Item Image */}
                      <div className="md:w-32 md:h-40 flex-shrink-0">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-40 md:h-full object-cover rounded-lg"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/150x200?text=No+Image';
                          }}
                        />
                      </div>

                      {/* Item Details */}
                      <div className="flex-grow">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                          {/* Item Info */}
                          <div className="flex-grow">
                            <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                              {item.title}
                            </h3>
                            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                              {item.description}
                            </p>
                            <div className="flex items-center gap-4">
                              <span className="text-lg font-bold text-green-600">
                                ${item.price.toFixed(2)} each
                              </span>
                              <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                                {item.language}
                              </span>
                            </div>
                          </div>

                          {/* Quantity Controls & Price */}
                          <div className="flex flex-col items-end gap-4 md:min-w-[200px]">
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-1">
                              <button
                                onClick={() => handleDecreaseQuantity(item.id)}
                                className="w-8 h-8 rounded-md bg-white shadow-sm hover:bg-gray-50 flex items-center justify-center text-gray-600 hover:text-gray-800 transition-colors"
                                disabled={item.quantity <= 1}
                              >
                                <i className="fas fa-minus text-sm"></i>
                              </button>
                              <span className="font-semibold text-gray-900 min-w-[2rem] text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => handleIncreaseQuantity(item)}
                                className="w-8 h-8 rounded-md bg-white shadow-sm hover:bg-gray-50 flex items-center justify-center text-gray-600 hover:text-gray-800 transition-colors"
                              >
                                <i className="fas fa-plus text-sm"></i>
                              </button>
                            </div>

                            {/* Total Price for this item */}
                            <div className="text-right">
                              <p className="text-lg font-bold text-gray-900">
                                ${item.totalPrice.toFixed(2)}
                              </p>
                              <p className="text-sm text-gray-500">
                                Total for {item.quantity} {item.quantity === 1 ? 'item' : 'items'}
                              </p>
                            </div>

                            {/* Remove Button */}
                            <button
                              onClick={() => handleRemoveItem(item.id)}
                              className="text-red-600 hover:text-red-800 text-sm font-medium transition-colors duration-200"
                            >
                              <i className="fas fa-times mr-1"></i>
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>
                  
                  <div className="space-y-4">
                    {/* Items breakdown */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-gray-600">
                        <span>Items ({totalQuantity}):</span>
                        <span>${totalAmount.toFixed(2)}</span>
                      </div>
                      
                      <div className="flex justify-between text-gray-600">
                        <span>Shipping:</span>
                        <span className={shippingCost === 0 ? 'text-green-600 font-medium' : ''}>
                          {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                        </span>
                      </div>
                      
                      {totalAmount > 0 && totalAmount <= 50 && (
                        <p className="text-sm text-blue-600">
                          <i className="fas fa-info-circle mr-1"></i>
                          Add ${(50 - totalAmount).toFixed(2)} more for free shipping!
                        </p>
                      )}
                    </div>
                    
                    {/* Total */}
                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-gray-900">Total:</span>
                        <span className="text-2xl font-bold text-blue-600">
                          ${finalTotal.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Checkout Button */}
                  <button className="w-full mt-6 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold py-4 rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
                    <i className="fas fa-lock mr-2"></i>
                    Proceed to Checkout
                  </button>
                  
                  {/* Continue Shopping */}
                  <button 
                    onClick={() => window.history.back()}
                    className="w-full mt-3 bg-gray-100 text-gray-700 font-medium py-3 rounded-lg hover:bg-gray-200 transition-colors duration-200"
                  >
                    <i className="fas fa-arrow-left mr-2"></i>
                    Continue Shopping
                  </button>
                  
                  {/* Security Badge */}
                  <div className="mt-6 flex items-center justify-center text-gray-500">
                    <i className="fas fa-shield-alt mr-2"></i>
                    <span className="text-sm">Secure Checkout</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;