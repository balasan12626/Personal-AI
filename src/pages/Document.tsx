import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Document: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'module';
    script.src = 'https://gradio.s3-us-west-2.amazonaws.com/4.44.0/gradio.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center overflow-hidden">
      <div className="container mx-auto p-6 rounded-lg shadow-xl bg-white animate-fade-in">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6 animate-bounce">
          Sumrize Agent
        </h1>
        <div className="relative w-full max-w-screen-md mx-auto animate-slide-in-left">
          <gradio-app src="https://qwen-qwen2-5-1m-demo.hf.space"></gradio-app>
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

export default Document;
