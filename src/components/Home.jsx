import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import Header from './Header';
import Blog from './Blog';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(null); // Track which book is being deleted

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const options = {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${Cookies.get('jwt_token')}`
        }
      };
      
      const response = await fetch('http://localhost:3005/api/book/getbooks', options);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log(data);
      setBooks(data);
    } catch (error) {
      console.error('Error fetching books:', error);
      setError('Failed to fetch books. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDelete = async (id) => {
    try {
      setDeleting(id);
      
      const response = await fetch(`http://localhost:3005/api/book/deletebook/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${Cookies.get("jwt_token")}`,
        },
      });

      if (response.ok) {
        setBooks(books.filter((book) => book._id !== id));
        console.log("Book deleted successfully");
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to delete book");
      }
    } catch (error) {
      console.error("Error deleting book:", error);
      setError("Failed to delete book. Please try again.");
    } finally {
      setDeleting(null);
    }
  };

  const handleRetry = () => {
    fetchBooks();
  };

  // Loading State
  if (loading) {
    return (
      <>
      
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-amber-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600">Loading your books...</p>
          </div>
        </div>
      </>
    );
  }

  // Error State
  if (error) {
    return (
      <>
      
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50 flex items-center justify-center">
          <div className="text-center max-w-md mx-auto px-6">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
              <p className="font-medium">Error</p>
              <p className="text-sm">{error}</p>
            </div>
            <button
              onClick={handleRetry}
              className="bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50 py-16 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-amber-700 to-orange-600 bg-clip-text text-transparent mb-5">
              BookShelf
            </h1>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto font-medium">
              Explore wonderful stories and expand your literary horizons
            </p>
          </div>

          {/* Empty State */}
          {books.length === 0 ? (
            <div className="text-center py-16">
              <div className="max-w-sm mx-auto">
                {/* Book Icon */}
                <svg className="w-24 h-24 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No books available</h3>
                <p className="text-gray-500 mb-4">Check back soon for new additions to our library.</p>
                <button
                  onClick={handleRetry}
                  className="bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  Refresh
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Book Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                {books.map((book) => (
                  <div key={book._id} className={deleting === book._id ? 'opacity-50 pointer-events-none' : ''}>
                    <Blog 
                      book={book} 
                      onDelete={handleDelete}
                    />
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="text-center mt-20">
                <p className="text-gray-500 text-sm">
                  Discover {books.length} amazing book{books.length !== 1 ? 's' : ''} in our library
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Home;