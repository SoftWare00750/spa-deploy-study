import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import WhisperBoxDeploy from './pages/WhisperBoxDeploy';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 pb-12 font-sans text-slate-900">
        <Header />
        
        <main className="max-w-5xl mx-auto px-4">
          {/* Routes acts as a switch, rendering the first matching Route */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/deploy" element={<WhisperBoxDeploy />} />
            
            {/* The asterisk acts as a catch-all for undefined client routes */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}