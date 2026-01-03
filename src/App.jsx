import { Routes, Route } from 'react-router-dom';
import './App.css';
// import Header from './components/header';
import Login from './pages/auth/login/login';
import SignupStudent from './pages/auth/signup/signupstudent';
import SignupCompany from './pages/auth/signup/signupcompany';
import Home from './pages/home/home';
import DigitsStep from './pages/auth/password/DigitsStep';
import NewPasswordStep from './pages/auth/password/NewPasswordStep';
import ForgotPassword from './pages/auth/password/ForgotPassword';
import ProfileCompany from './pages/company/profile/ProfileCompany';
import OffersCompany from './pages/company/offers/OffersCompany';
import OfferDetails from './pages/company/offers/OfferDetails';
import AddOffer from './pages/company/offers/AddOffer';
import EditOffer from './pages/company/offers/EditOffer';
import DashboardCompany from './pages/company/dashboard/DashboardCompany';
import ProfileStudent from './pages/student/profile/ProfileStudent';
import CVStudent from './pages/student/profile/CVStudent';
import StudentHome from './pages/student/home/StudentHome';
import StudentOfferDetails from './pages/student/home/StudentOfferDetails';
import ApplicationCompany from './pages/company/offers/ApplicationCompany';
import ApplicationStudent from './pages/student/application/ApplicationStudent';

function App() {
  return (
    <>
      <main className="pt-18"></main>
      <Routes>
        <Route path="/signupstudent" element={<SignupStudent />} />
        <Route path="/signupcompany" element={<SignupCompany />} />
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password/otp" element={<DigitsStep />} />
        <Route path="/forgot-password/new-password" element={<NewPasswordStep />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/company/profile" element={<ProfileCompany />} />
        <Route path="/company/dashboard" element={<DashboardCompany />} />
        <Route path="/company/offers" element={<OffersCompany />} />
        <Route path="/offers/:id" element={<OfferDetails />} />
        <Route path="/add-offer" element={<AddOffer />} />
        <Route path="/offers/edit/:id" element={<EditOffer />} />
        <Route path="/student/profile" element={<ProfileStudent />} />
        <Route path="/student/cv" element={<CVStudent />} />
        <Route path="/student/home" element={<StudentHome />} />
        <Route path="/student/offers/:id" element={<StudentOfferDetails />} />
        <Route path="/applications-company" element={<ApplicationCompany />} />
        <Route path="/student/applications" element={<ApplicationStudent />} />
      </Routes>
    </>
  );
}

export default App;
