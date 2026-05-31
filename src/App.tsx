import CartContainer from './components/CartContainer';
import Modal from './components/Modal';
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />
      <CartContainer />
      <Modal />
    </div>
  );
}

export default App;
