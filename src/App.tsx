import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import MainPage from './pages/MainPage';
import Footer from './components/Footer';
import Codingagent from './pages/Codingagent';
import Fitnessagent from './pages/Fitnessagent';
import Stock from './pages/Stock'
import Document from './pages/Document';
function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/fitnessagent" element={<Fitnessagent />} />
          <Route path="/codingagent" element={<Codingagent />} />
          <Route path='/stock'element={<Stock/>}/>.
          <Route path='/doc'element={<Document/>}/>


        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;