import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/CartSlice';

const Blog = ({ book, onDelete }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    const cartItem = {
      id: book._id,
      title: book.title,
      price: book.price,
      imageUrl: book.imageUrl,
      description: book.description,
      language: book.language
    };
    
    dispatch(addToCart(cartItem));
    
    // Optional: Show success message
    console.log(`${book.title} added to cart!`);
    
    // You could also add a toast notification here
    // toast.success(`${book.title} added to cart!`);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${book.title}"?`)) {
      onDelete(book._id);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden group border border-gray-200 max-w-sm mx-auto">
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <img
          src={book.imageUrl}
          alt={book.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
          }}
        />
        
        {/* Delete button overlay */}
        <button
          onClick={handleDelete}
          className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-lg"
          title="Delete Book"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
        
        {/* Language badge */}
        <div className="absolute bottom-3 left-3">
          <span className="text-xs font-medium text-white bg-black bg-opacity-70 px-2 py-1 rounded-full">
            {book.language}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h2 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 leading-tight">
          {book.title}
        </h2>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {book.description}
        </p>

        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-amber-600">
            ${typeof book.price === 'string' ? book.price.replace('$', '') : book.price}
          </span>
          
          <button 
            onClick={handleAddToCart}
            className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-medium py-2 px-4 rounded-lg transform transition-all duration-200 hover:shadow-md active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 flex items-center gap-2"
          >
            {/* Cart Icon */}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 1.5M7 13l2.5 2.5m4.5 2a2 2 0 100-4 2 2 0 000 4zm-8 0a2 2 0 100-4 2 2 0 000 4z" />
            </svg>
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Blog;