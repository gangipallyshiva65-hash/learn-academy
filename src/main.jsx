import { createRoot } from 'react-dom/client';
import '@fontsource/teachers/latin-400.css';
import '@fontsource/teachers/latin-500.css';
import '@fontsource/teachers/latin-600.css';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-500-italic.css';
import '@fontsource/poppins/latin-700.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/outfit/latin-500.css';
import './styles/base.css';
import './styles/pages.css';
import './styles/player.css';
import './styles/mobile.css';
import App from './App.jsx';
import { StoreProvider } from './store.jsx';

createRoot(document.getElementById('root')).render(<StoreProvider><App /></StoreProvider>);
