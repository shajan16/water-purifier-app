
import { useEffect, useState } from 'react';

import {
  collection,
  onSnapshot,
  query,
  where,
  doc,
  updateDoc,
} from 'firebase/firestore';

import { db } from './firebase';

export default function Dealers() {
  const [dealers, setDealers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const dealersQuery = query(
      collection(db, 'users'),
      where('role', '==', 'Dealer')
    );

    const unsubscribe = onSnapshot(
      dealersQuery,
      (snapshot) => {
        const dealerList = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }));

        setDealers(dealerList);
        setLoading(false);
      },
      (error) => {
        console.error('Dealer fetch error:', error);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const updateDealerStatus = async (dealerId, status) => {
    try {
      await updateDoc(doc(db, 'users', dealerId), {
        status,
      });

      alert(`Dealer ${status} successfully!`);
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  if (loading) {
    return <p>Loading dealers...</p>;
  }

  return (
    <section className="dealers-section">
      <h2>Dealer Management</h2>

      {dealers.length === 0 ? (
        <p>No dealer registrations found.</p>
      ) : (
        dealers.map((dealer) => (
          <div className="dealer-card" key={dealer.id}>
            <h3>{dealer.name}</h3>

            <p>Email: {dealer.email}</p>

            <p>
              Status:
              <strong className={`status ${dealer.status}`}>
                {' '}{dealer.status}
              </strong>
            </p>

            {dealer.status === 'pending' && (
              <div className="dealer-actions">
                <button
                  className="approve"
                  onClick={() =>
                    updateDealerStatus(dealer.id, 'approved')
                  }
                >
                  Approve
                </button>

                <button
                  className="reject"
                  onClick={() =>
                    updateDealerStatus(dealer.id, 'rejected')
                  }
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </section>
  );
}
