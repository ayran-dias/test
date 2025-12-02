import React from 'react';
import { ReceiptView } from './components/ReceiptView';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <ReceiptView />
    </div>
  );
};

export default App;