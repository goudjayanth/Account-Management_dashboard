// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import Sidebar from './components/Sidebar';
// import Profile from './components/Profile';
// import Notifications from './components/Notifications';
// import Billing from './components/Billing';
// import Plans from './components/Plans';
// import Login from './components/Login';
// import Register from './components/Register';
// // localStorage.removeItem('user_id');



// export default function App() {
//   const userId = localStorage.getItem('user_id');

//   return (
//     <Router>
//       {!userId ? (
//         <Routes>
//           <Route path="/" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="*" element={<Navigate to="/" replace />} />
//         </Routes>
//       ) : (
//         <div className="d-flex">
//           <Sidebar />
//           <div className="p-4 flex-grow-1">
//             <Routes>
//               <Route path="/dashboard/profile" element={<Profile />} />
//               <Route path="/dashboard/notifications" element={<Notifications />} />
//               <Route path="/dashboard/billing" element={<Billing />} />
//               <Route path="/dashboard/plans" element={<Plans />} />
//               <Route path="*" element={<Navigate to="/dashboard/profile" replace />} />
//             </Routes>
//           </div>
//         </div>
//       )}
//     </Router>
//   );
// }







import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Profile from './components/Profile';
import Notifications from './components/Notifications';
import Billing from './components/Billing';
import Plans from './components/Plans';
import Login from './components/Login';
import Register from './components/Register';

export default function App() {
  const [userId, setUserId] = useState(null);

  // On app mount, load userId from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user_id');
    if (storedUser) {
      setUserId(storedUser);
    }
  }, []);

  // When logging out, clear userId state
  const handleLogout = () => {
    localStorage.removeItem('user_id');
    setUserId(null);
  };

  return (
    <Router>
      {!userId ? (
        <Routes>
          {/* Pass setUserId to Login/Register so they can update on success */}
          <Route path="/" element={<Login setUserId={setUserId} />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      ) : (
        <div className="d-flex">
          <Sidebar />
          <div className="p-4 flex-grow-1">
            <Routes>
              <Route 
                path="/dashboard/profile" 
                element={<Profile onLogout={handleLogout} />} 
              />
              <Route path="/dashboard/notifications" element={<Notifications />} />
              <Route path="/dashboard/billing" element={<Billing />} />
              <Route path="/dashboard/plans" element={<Plans />} />
              <Route path="*" element={<Navigate to="/dashboard/profile" replace />} />
            </Routes>
          </div>
        </div>
      )}
    </Router>
  );
}
