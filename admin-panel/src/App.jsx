
import { useEffect, useState } from 'react';


import {
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';

import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from 'firebase/firestore';

import { auth, db } from './firebase';
import './App.css';
import Dealers from './Dealers';
import ServiceDesk from './ServiceDesk';

// Orders component
function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ordersQuery = query(
      collection(db, 'orders'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      ordersQuery,
      (snapshot) => {
        const orderList = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }));

        setOrders(orderList);
        setLoading(false);
      },
      (error) => {
        console.error('Orders error:', error);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const changeStatus = async (orderId, status) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), {
        status,
      });

      alert('Order status updated!');
    } catch (error) {
      alert('Update failed: ' + error.message);
    }
  };

  if (loading) {
    return <p>Loading orders...</p>;
  }

  return (
    <section className="orders-section">
      <h2>Customer Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order.id}>
            <h3>Order ID: {order.id}</h3>

            <p><b>Customer:</b> {order.customerEmail}</p>
            <p><b>Phone:</b> {order.phone}</p>
            <p><b>Address:</b> {order.address}</p>
            <p><b>Total:</b> ₹{order.totalAmount}</p>
            <p><b>Payment:</b> {order.paymentStatus}</p>
            <p><b>Status:</b> {order.status}</p>

            <h4>Products</h4>

            {order.items?.map((item, index) => (
              <p key={index}>
                {item.name} × {item.quantity}
              </p>
            ))}

            <div className="status-buttons">
              <button
                onClick={() => changeStatus(order.id, 'Approved')}
              >
                Approve
              </button>

              <button
                onClick={() => changeStatus(order.id, 'Rejected')}
              >
                Reject
              </button>

              <button
                onClick={() => changeStatus(order.id, 'Shipped')}
              >
                Shipped
              </button>

              <button
                onClick={() => changeStatus(order.id, 'Delivered')}
              >
                Delivered
              </button>
            </div>
          </div>
        ))
      )}
    </section>
  );
}

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [admin, setAdmin] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const userDoc = await getDoc(
        doc(db, 'users', result.user.uid)
      );

      if (
        !userDoc.exists() ||
        userDoc.data().role !== 'Admin' ||
        userDoc.data().status !== 'active'
      ) {
        await signOut(auth);
        setError('Admin access denied.');
        return;
      }

      setAdmin(userDoc.data());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setAdmin(null);
    setEmail('');
    setPassword('');
  };

  if (admin) {
    return (
      <div className="dashboard">
        <header className="topbar">
          <h2>AquaPure Admin</h2>
          <button onClick={handleLogout}>Logout</button>
        </header>

        <main className="dashboard-content">
          <h1>Welcome, {admin.name}!</h1>
          <p>Manage your AquaPure orders below.</p>

          <Dealers />
          <ServiceDesk />
          <Orders />

        </main>
      </div>
    );
  }

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleLogin}>
        <h1>AquaPure</h1>
        <p>Admin Panel Login</p>

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login as Admin'}
        </button>
      </form>
    </div>
  );
}

export default App;
