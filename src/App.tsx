import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GarageProvider } from './context/GarageContext';
import DashboardContent from './pages/Dashboard';
import Garage from './pages/Garage';
import DocumentVault from './pages/DocumentVault';
import ServiceLog from './pages/ServiceLog';
import ServiceEntry from './pages/ServiceEntry';
import Store from './pages/Store';
import DocumentsCarousel from './pages/DocumentsCarousel';
import ResaleCertificate from './pages/ResaleCertificate';
import BikeDetails from './pages/BikeDetails';
import AddMotorcycle from './pages/AddMotorcycle';
import MainLayout from './components/layout/MainLayout';

function App() {
  return (
    <GarageProvider>
      <Router>
        <div className="min-h-screen bg-white transition-colors duration-200 overflow-x-hidden">
          <Routes>
            <Route element={<MainLayout><DashboardContent /></MainLayout>}>
              <Route path="/" element={null} />
              <Route path="/garage" element={<Garage />} />
              <Route path="/vault" element={<DocumentVault />} />
              <Route path="/service" element={<ServiceLog />} />
              <Route path="/service-entry" element={<ServiceEntry />} />
              <Route path="/store" element={<Store />} />
              <Route path="/license" element={<DocumentsCarousel />} />
              <Route path="/registration" element={<DocumentsCarousel />} />
              <Route path="/tax-token" element={<DocumentsCarousel />} />
              <Route path="/certificate" element={<ResaleCertificate />} />
              <Route path="/bike/:id" element={<BikeDetails />} />
              <Route path="/add-motorcycle" element={<AddMotorcycle />} />
            </Route>
            {/* Fallback for unknown routes - render Dashboard */}
            <Route path="*" element={<MainLayout><DashboardContent /></MainLayout>} />
          </Routes>
        </div>
      </Router>
    </GarageProvider>
  );
}

export default App;
