'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { isAuthenticated, logout, getCurrentUser } from '../lib/auth';

export default function Layout({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    setIsLoggedIn(isAuthenticated());
    setCurrentUser(getCurrentUser());
  }, []);

  const handleLogout = () => {
    logout();
    setIsLoggedIn(false);
    setCurrentUser(null);
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold">
              SecurityBoat
            </Link>
            
            <nav className="flex items-center space-x-6">
              <Link href="/" className="hover:text-blue-200 transition">
                Home
              </Link>
              
              {isLoggedIn ? (
                <div className="flex items-center space-x-4">
                  <span className="text-blue-200">
                    Welcome, {currentUser?.name || 'User'}
                  </span>
                  <Link href="/products" className="hover:text-blue-200 transition">
                    Products
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link 
                    href="/login" 
                    className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded transition"
                  >
                    Login
                  </Link>
                  <Link 
                    href="/register" 
                    className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded transition"
                  >
                    Register
                  </Link>
                </div>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Rest of the code remains same */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="bg-gray-800 text-white py-6">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 SecurityBoat. Frontline Of Your Business.</p>
          <p className="text-gray-400 mt-2">Product Dashboard Assignment</p>
        </div>
      </footer>
    </div>
  );
}