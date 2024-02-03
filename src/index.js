import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'simplebar/src/simplebar.css';
import { Provider as ReduxProvider } from 'react-redux';
import { store, persistor } from 'store';
import reportWebVitals from './reportWebVitals';
import App from './App';
import { PersistGate } from 'redux-persist/integration/react';

// Main page render
const container = document.getElementById('root');
const root = createRoot(container);

function Main() {
  useEffect(() => {
    // You can add any other initialization logic here if needed
  }, []);

  return (
    <StrictMode>
      <ReduxProvider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <BrowserRouter basename="/hotCourier">
            <App />
          </BrowserRouter>
        </PersistGate>
      </ReduxProvider>
    </StrictMode>
  );
}

root.render(<Main />);
reportWebVitals();
