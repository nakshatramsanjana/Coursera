import React, { useReducer } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BookingPage from "./components/BookingPage";
import ConfirmedBooking from "./components/ConfirmedBooking";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MenuPage from "./components/MenuPage";  
import Main from "./components/Main";
import AboutPage from "./components/About";
import ContactPage from "./components/Contact";
import { fetchAPI, submitAPI } from "./utils/api";

const initializeTimes = () => fetchAPI(new Date());
const updateTimes = (state, action) => fetchAPI(new Date(action.date));

export default function App() {
  const [availableTimes, dispatch] = useReducer(updateTimes, initializeTimes());

  const submitForm = (formData, navigate) => {
    const success = submitAPI(formData);
    if (success) {
      navigate("/confirmed", { state: { formData } }); 
    }
  };

  return (
    <Router>
      <Header />
      <main style={{ minHeight: "70vh", padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Main />} /> 
          <Route
            path="/booking"
            element={
              <BookingPage
                availableTimes={availableTimes}
                dispatch={dispatch}
                submitForm={submitForm}
              />
            }
          />
          <Route path="/menu" element={<MenuPage />} /> 
          <Route path="/confirmed" element={<ConfirmedBooking />} />
          <Route path="/about" element={<AboutPage />} /> 
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}
