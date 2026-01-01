import React, { useEffect, useState, useRef } from "react";
import ParkingSlot from "./ParkingSlot.jsx";
import BillReceiptModal from "./BillReceiptModal.jsx";
import axios from "axios";

function ParkingGrid() {
  const [slots, setSlots] = useState([]);
  const [bill, setBill] = useState(null);

  const [searchVehicle, setSearchVehicle] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [highlightedSlotId, setHighlightedSlotId] = useState(null);

  const slotRefs = useRef({});

  useEffect(() => {
    fetchSlots();
  }, []);

  const fetchSlots = async () => {
    const res = await axios.get("http://localhost:4000/slots");
    setSlots(res.data);
  };

  // AUTO PARK
  const autoAssignSlot = async () => {
    const vehicle = prompt("Enter Vehicle Number:");
    if (!vehicle) return;

    const freeSlot = slots.find((s) => !s.booked);
    if (!freeSlot) {
      alert("No free slots available");
      return;
    }

    await axios.post("http://localhost:4000/book", {
      slotId: freeSlot.id,
      vehicle,
    });

    setHighlightedSlotId(freeSlot.id);

    setTimeout(() => {
      slotRefs.current[freeSlot.id]?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 200);

    fetchSlots();
  };

  // EXIT
  const exitSlot = async (id) => {
    const res = await axios.delete(
      `http://localhost:4000/delete/${id}`
    );
    setBill(res.data);
    setHighlightedSlotId(null);
    fetchSlots();
  };

  // SEARCH VEHICLE
  const handleSearch = () => {
    const found = slots.find(
      (s) =>
        s.booked &&
        s.vehicle?.toLowerCase() === searchVehicle.toLowerCase()
    );

    if (found) {
      setSearchResult({ found: true, slotId: found.id });
      setHighlightedSlotId(found.id);

      setTimeout(() => {
        slotRefs.current[found.id]?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 200);
    } else {
      setSearchResult({ found: false });
      setHighlightedSlotId(null);
    }
  };

  return (
    <>
      {/* SEARCH + AUTO PARK */}
      <div style={{ padding: "10px", display: "flex", gap: "10px" }}>
        <input
          placeholder="Enter Vehicle Number"
          value={searchVehicle}
          onChange={(e) => setSearchVehicle(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button onClick={autoAssignSlot}>🚗 Park Vehicle</button>

        {searchResult && (
          <span>
            {searchResult.found
              ? `✅ Found in Slot ${searchResult.slotId}`
              : "❌ Vehicle not parked"}
          </span>
        )}
      </div>

      {/* PARKING SLOTS */}
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {slots.map((slot) => (
          <ParkingSlot
            key={slot.id}
            slot={slot}
            onExit={exitSlot}
            highlighted={slot.id === highlightedSlotId}
            slotRef={(el) => (slotRefs.current[slot.id] = el)}
          />
        ))}
      </div>

      <BillReceiptModal bill={bill} onClose={() => setBill(null)} />
    </>
  );
}

export default ParkingGrid;
