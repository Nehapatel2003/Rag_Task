import React from 'react';
import ReactDOM from 'react-dom/client';

import 'react-toastify/dist/ReactToastify.css';
import App from './App';
import './index.css';
import authStore from './store/authStore';

function Main() {

  const checked = React.useRef(false);

  React.useEffect(() => {
    if (!checked.current) {
      checked.current = true;
      authStore.getState().checkAuth();
    }
  }, []);

  return <App />;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>
);