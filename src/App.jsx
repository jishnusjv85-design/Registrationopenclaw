/**
 * Main App Component with Routing
 */
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import ServiceCategory from './pages/ServiceCategory';
import WorkerProfile from './pages/WorkerProfile';
import Booking from './pages/Booking';
import EquipmentRental from './pages/EquipmentRental';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Confirmation from './pages/Confirmation';
import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AddWorker from './pages/AddWorker';
import AddEquipment from './pages/AddEquipment';
import Reports from './pages/Reports';
import Contact from './pages/Contact';
import About from './pages/About';
import Services from './pages/Services';
import WorkCategories from './pages/WorkCategories';
import EmployerDashboard from './pages/EmployerDashboard';

// Component to conditionally show Header/Footer
const AppLayout = ({ children }) => {
  const location = useLocation();
  const isExcludedPage = location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/user-dashboard' || location.pathname === '/employer-login';

  if (isExcludedPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <ScrollToTop />
          <AppLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/category/:categoryId" element={<ServiceCategory />} />
              <Route path="/worker/:workerId" element={<WorkerProfile />} />
              <Route path="/booking/:workerId" element={<Booking />} />
              <Route path="/services/*" element={<Services />} />
              <Route path="/equipment" element={<EquipmentRental />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/confirmation" element={<Confirmation />} />
              <Route path="/login" element={<Login />} />
              <Route path="/employer-login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route 
                path="/user-dashboard" 
                element={
                  <ProtectedRoute>
                    <UserDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/employer-dashboard" element={<EmployerDashboard />} />
              <Route 
                path="/admin/add-worker" 
                element={
                  <ProtectedRoute>
                    <AddWorker />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/add-equipment" 
                element={
                  <ProtectedRoute>
                    <AddEquipment />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/reports" 
                element={
                  <ProtectedRoute>
                    <Reports />
                  </ProtectedRoute>
                } 
              />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </AppLayout>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
