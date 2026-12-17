import React from 'react';
import ReactDOM from 'react-dom/client';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import App from './App';
import './index.css';
import authStore from './store/authStore';

function Main() {
  React.useEffect(() => { authStore.getState().checkAuth(); }, []);
  return <><App /><ToastContainer position="top-right" autoClose={3000} /></>;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><Main /></React.StrictMode>
);

// function Main() {
//   React.useEffect(() => {
//     // Don't check authentication on the login page
//     if (window.location.pathname !== "/login") {
//       authStore.getState().checkAuth();
//     }
//   }, []);

//   return <App />;
// }
