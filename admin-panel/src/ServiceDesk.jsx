
import React, { useEffect, useState } from 'react';
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  doc,
  updateDoc,
} from 'firebase/firestore';

import { db } from './firebase';

export default function ServiceDesk() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const q = query(
      collection(db, 'serviceRequests'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setRequests(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data(),
          }))
        );
        setLoading(false);
        setError('');
      },
      (err) => {
        console.error('Service requests error:', err);
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await updateDoc(doc(db, 'serviceRequests', id), {
        status,
      });
    } catch (err) {
      console.error('Status update failed:', err);
      alert('Could not update status: ' + err.message);
    }
  };

  if (loading) return <p>Loading service requests...</p>;

  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ padding: '24px' }}>
      <h2>Service Desk</h2>
      <p>Total Requests: {requests.length}</p>

      {requests.length === 0 ? (
        <p>No service requests found.</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              marginTop: '20px',
            }}
          >
            <thead>
              <tr style={{ background: '#f1f5f9' }}>
                {[
                  'Product',
                  'Issue',
                  'Customer Email',
                  'Phone',
                  'Address',
                  'Status',
                ].map((heading) => (
                  <th
                    key={heading}
                    style={{
                      padding: '12px',
                      border: '1px solid #ddd',
                      textAlign: 'left',
                    }}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {requests.map((request) => (
                <tr key={request.id}>
                  <td style={cellStyle}>{request.product || '-'}</td>
                  <td style={cellStyle}>{request.issue || '-'}</td>
                  <td style={cellStyle}>{request.email || '-'}</td>
                  <td style={cellStyle}>{request.phone || '-'}</td>
                  <td style={cellStyle}>{request.address || '-'}</td>
                  <td style={cellStyle}>
                    <select
                      value={request.status || 'Pending'}
                      onChange={(e) =>
                        updateStatus(request.id, e.target.value)
                      }
                      style={{ padding: '8px' }}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const cellStyle = {
  padding: '12px',
  border: '1px solid #ddd',
  textAlign: 'left',
};
