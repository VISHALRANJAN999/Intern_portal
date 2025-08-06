import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [intern, setIntern] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/intern')
      .then(res => setIntern(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen font-bold">
      <h2 className="text-3xl font-bold mb-6    " > Welcome To Your Dashboard</h2>
      {intern ? (
        <div className="bg-white p-6 rounded shadow space-y-4">
          <p><strong>Name:</strong> {intern.name}</p>
          <p><strong>Referral Code:</strong> {intern.referralCode}</p>
          <p><strong>Total Donations:</strong> ₹{intern.donationsRaised}</p>

          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-2" >Rewards</h3>
            <ul className="list-disc pl-5">
              <li>👕 Free T-shirt (Unlocked)</li>
              <li>🏆 Gift Hamper (Locked)</li>
              <li>🚀 Certificate (Unlocked)</li>
            </ul>
          </div>
        </div>
      ) : <p>Loading...</p>}
    </div>
  );
};

export default Dashboard;