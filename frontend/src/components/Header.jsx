import React from "react";

const Header = () => {
  return (
    <header className="bg-white border-b border-green-100 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Propulso</h1>
              <p className="text-sm text-gray-500">AI Product Manager</p>
            </div>
          </div>
          <div className="text-xs text-gray-400 bg-gray-50 px-3 py-1 rounded-full">
            Powered by Perplexity AI & CABOT
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
