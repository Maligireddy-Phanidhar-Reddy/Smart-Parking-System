import React from "react";

function BillReceiptModal({ bill, onClose }) {
  if (!bill) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          width: "300px",
          fontFamily: "monospace",
        }}
      >
        <h3 style={{ textAlign: "center" }}>Parking Receipt</h3>
        <hr />
        <p>Slot No: {bill.id}</p>
        <p>Vehicle: {bill.vehicle}</p>
        <p>
          Entry: {new Date(bill.entry_time).toLocaleTimeString()}
        </p>
        <p>
          Exit: {new Date(bill.exit_time).toLocaleTimeString()}
        </p>
        <p>Amount: ₹{bill.amount}</p>
        <button onClick={onClose} style={{ width: "100%" }}>
          OK
        </button>
      </div>
    </div>
  );
}

export default BillReceiptModal;
