import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Dashboard from "@/pages/Dashboard";
import RequestDelivery from "@/pages/RequestDelivery";
import LiveTracking from "@/pages/LiveTracking";
import DeliveryConfirmed from "@/pages/DeliveryConfirmed";
import LiveBidding from "@/pages/LiveBidding";
import ConfirmPay from "@/pages/ConfirmPay";
import DeliveryBooked from "@/pages/DeliveryBooked";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/request" element={<RequestDelivery />} />
          <Route path="/tracking" element={<LiveTracking />} />
          <Route path="/confirmed" element={<DeliveryConfirmed />} />
          <Route path="/bidding" element={<LiveBidding />} />
          <Route path="/confirm-pay" element={<ConfirmPay />} />
          <Route path="/booked" element={<DeliveryBooked />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}
