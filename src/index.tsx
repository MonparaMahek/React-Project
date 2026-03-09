import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import loginStore from './redux/loginStore';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
       <Provider store={loginStore}>
              <BrowserRouter>
                     <App />
              </BrowserRouter>
       </Provider>

);
