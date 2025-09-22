// src/index.js (or App.js if it's your root)
import React from 'react';
import ReactDOM from 'react-dom/client'; // For React 18+
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from './redux/CartStore'; // Adjust path as per your project structure
import Cart from './components/Cart'; // Your main Cart component
import App from './App'; // Your main App component

import './index.css'; // Assuming you have a CSS file for Tailwind

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>
  </React.StrictMode>
);