import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard({ onLogout }) {
  const [revenue, setRevenue] = useState(0);
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    fetchRevenue();
    fetchSlots();
  }, []);

  const fetchRevenue = async () => {
    const res = await axios.get("http://localhost:4000/revenue/today");
    setRevenue(Number(res.data.total));
  };

  const fetchSlots = async () => {
    const res = await axios.get("http://localhost:4000/slots");
    setSlots(res.data);
  };

  const totalSlots = slots.length;
  const occupiedSlots = slots.filter((s) => s.booked).length;
  const freeSlots = totalSlots - occupiedSlots;

  // Only exited slots with amount
  const revenueSlots = slots.filter((s) => s.amount);

  // Find max amount for scaling bars
  const maxAmount = Math.max(...revenueSlots.map((s) => s.amount), 1);

  return (
    <div style={{ padding: "20px" }}>
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Admin Dashboard</h1>
        <button
          onClick={onLogout}
          style={{
            padding: "8px 14px",
            backgroundColor: "#e03131",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      {/* DASHBOARD CARDS */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <Card title="💰 Revenue Today" value={`₹${revenue}`} />
        <Card title="🅿️ Total Slots" value={totalSlots} />
        <Card title="🟢 Free Slots" value={freeSlots} />
        <Card title="🔴 Occupied Slots" value={occupiedSlots} />
      </div>

      {/* 📊 REVENUE BAR CHART */}
      <h2 style={{ marginTop: "40px" }}>Revenue Chart</h2>

      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: "20px",
          height: "200px",
          marginTop: "20px",
          borderLeft: "2px solid black",
          borderBottom: "2px solid black",
          padding: "10px",
        }}
      >
        {revenueSlots.length === 0 && (
          <p>No revenue data available</p>
        )}

        {revenueSlots.map((slot) => (
          <div
            key={slot.id}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* BAR */}
            <div
              style={{
                width: "40px",
                height: `${(slot.amount / maxAmount) * 160}px`,
                backgroundColor: "#339af0",
                marginBottom: "5px",
              }}
              title={`₹${slot.amount}`}
            />

            {/* LABEL */}
            <div style={{ fontSize: "12px" }}>
              S{slot.id}
            </div>
            <div style={{ fontSize: "12px" }}>
              ₹{slot.amount}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f1f3f5",
        fontSize: "18px",
        fontWeight: "bold",
        minWidth: "180px",
        textAlign: "center",
        borderRadius: "6px",
      }}
    >
      {title}
      <br />
      {value}
    </div>
  );
}

export default AdminDashboard;
