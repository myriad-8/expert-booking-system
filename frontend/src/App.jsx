import { BrowserRouter, Routes, Route } from "react-router-dom";

import ExpertsPage from "./pages/ExpertsPage";
import ExpertDetails from "./pages/ExpertDetails";
import MyBookings from "./pages/MyBookings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ExpertsPage />} />
        <Route path="/expert/:id" element={<ExpertDetails />} />
        <Route path="/bookings" element={<MyBookings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;