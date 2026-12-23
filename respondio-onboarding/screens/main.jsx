import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../tokens/base.css';
import { App } from './improved-step/App.jsx';
import { GoogleDemo } from './improved-step/GoogleDemo.jsx';

// Task 3: if screens/second-screen/index.jsx exists, it opens at #second.
const SecondScreen = Object.values(import.meta.glob('./second-screen/index.jsx', { eager: true }))[0]?.default;
const google = new URLSearchParams(window.location.search).has('google');
const isSecond = () => window.location.hash === '#second';

function Root() {
  const [second, setSecond] = useState(isSecond);
  useEffect(() => {
    const show = () => setSecond(isSecond());
    window.addEventListener('hashchange', show);
    return () => window.removeEventListener('hashchange', show);
  }, []);
  if (google) return <GoogleDemo />;
  return second && SecondScreen ? <SecondScreen /> : <App />;
}
createRoot(document.getElementById('root')).render(<Root />);
