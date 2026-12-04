import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {initAutoUpdateCheck} from './lib/autoUpdate';

initAutoUpdateCheck();
(window as unknown as { __CSC_MOUNTED__?: boolean }).__CSC_MOUNTED__ = true;
createRoot(document.getElementById('root')!).render(<App />);
