import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Leaderboard = () => {
     const [data, setData] = useState([]);
      useEffect(() => {
    axios.get('http://localhost:5000/api/leaderboard')
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);
  return (
     <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Leaderboard</h1>
      <div className="bg-white shadow p-4 rounded">
        <table className="w-full table-auto">
          <thead>
            <tr className="bg-gray-200">
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Total Donations</th>
            </tr>
          </thead>
          <tbody>
            {data.map((user, index) => (
              <tr key={index} className="border-t">
                <td className="px-4 py-2">{user.name}</td>
                <td className="px-4 py-2">${user.donations}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Leaderboard