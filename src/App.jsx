import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Browse from './pages/Browse';
import Dashboard from './pages/Dashboard';
import AddMedicine from './pages/AddMedicine';
import Profile from './pages/Profile';
import NgoMap from './pages/NgoMap';
import FAQChat from './components/FAQChat';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Toaster position="top-center" />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/add" element={<AddMedicine />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/ngos" element={<NgoMap />} />
          </Routes>
        </main>
        <FAQChat />
      </div>
    </BrowserRouter>
  );
}

export default App;
