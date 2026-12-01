import { Routes, Route } from 'react-router';
import { Homepage } from '../pages/Homepage';
import { Checkoutpage } from '../pages/checkoutpage';
import { Orderspage } from '../pages/orderspage';
import { Tracking } from '../pages/tracking';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/checkout" element={<Checkoutpage />} />
      <Route path="/orders" element={<Orderspage />} />
      <Route path="/tracking" element={<Tracking />} />
    </Routes>
  );
}

export default App;