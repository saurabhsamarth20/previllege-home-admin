import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import App from './App';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode >
    <ToastContainer />
    <App />
  </React.StrictMode>,
)
