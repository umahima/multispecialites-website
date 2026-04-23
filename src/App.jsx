import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Specialities from './pages/Specialities';
import Doctors from './pages/Doctors';
import InternationalPatients from './pages/InternationalPatients';
import About from './pages/About';
import Contact from './pages/Contact';
import OnlinePayment from './pages/OnlinePayment';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/specialities" element={<Specialities />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/international" element={<InternationalPatients />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/payment" element={<OnlinePayment />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
