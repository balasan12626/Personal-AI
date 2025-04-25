import React from 'react';
import { useNavigate } from 'react-router-dom';

const Stock: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center overflow-hidden">
      <div className="container mx-auto p-6 rounded-lg shadow-xl bg-white animate-fade-in">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6 animate-bounce">
          Stock Analysis Agent
        </h1>
        <div className="relative w-full max-w-screen-md mx-auto animate-slide-in-left">
        <iframe
     	src="https://bala00712200502-stock.hf.space"
	    frameBorder="0"
	   width="850"
       title='Stockanalist Agent'
     	height="450"></iframe>

          <button
            onClick={() => navigate('/')}
            className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default Stock;