import React, { useState } from "react";
import ParkingGrid from "./components/ParkingGrid.jsx";
import AdminLogin from "./components/AdminLogin.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div>
      <h1>Smart Parking System</h1>

      {isAdmin ? (
        <AdminDashboard onLogout={() => setIsAdmin(false)} />
      ) : (
        <>
          <ParkingGrid />
          <hr />
          <AdminLogin onLogin={setIsAdmin} />
        </>
      )}
    </div>
  );
}

export default App;
