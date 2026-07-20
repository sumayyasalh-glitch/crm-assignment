import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/customers');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="text-center text-white">
        <h1 className="text-5xl font-bold mb-4">Welcome to CRM</h1>
        <p className="text-xl mb-8">Manage your customers efficiently with our modern CRM application</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={() => navigate('/login')}
            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-bold transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate('/register')}
            className="bg-blue-700 hover:bg-blue-800 px-8 py-3 rounded-lg font-bold border-2 border-white transition"
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}
