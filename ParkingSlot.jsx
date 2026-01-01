import React from "react";

function ParkingSlot({ slot, onExit, highlighted, slotRef }) {
  return (
    <div
      ref={slotRef}
      style={{
        width: "220px",
        height: "230px",
        border: highlighted ? "3px solid gold" : "1px solid black",
        boxShadow: highlighted ? "0 0 15px gold" : "none",
        backgroundColor: slot.booked ? "#c92a2a" : "#2f9e44",
        color: "white",
        padding: "12px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: "6px",
      }}
    >
      <div>
        <div style={{ fontSize: "18px" }}>🅿️ Slot {slot.id}</div>
        <div>🚗 {slot.booked ? slot.vehicle : "Free"}</div>
        {slot.entry_time && (
          <div style={{ fontSize: "12px" }}>
            ⏱ {new Date(slot.entry_time).toLocaleTimeString()}
          </div>
        )}
      </div>

      {slot.booked && (
        <button onClick={() => onExit(slot.id)}>Exit</button>
      )}
    </div>
  );
}

export default ParkingSlot;
