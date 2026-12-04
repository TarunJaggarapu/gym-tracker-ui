import React, { useState } from "react";
import MemberDashboard from "./MemberDashboard";
import { members, initialWorkouts } from "./data/gymData";
import "./MemberDashboard.css";

export default function App() {
  const [selectedMemberId, setSelectedMemberId] = useState(members[0].id);
  const [workouts, setWorkouts] = useState(initialWorkouts);

  const selectedMember = members.find((m) => m.id === selectedMemberId);

  const toggleWorkoutStatus = (workoutId) => {
    setWorkouts((current) =>
      current.map((w) =>
        w.id === workoutId
          ? { ...w, status: w.status === "completed" ? "pending" : "completed" }
          : w
      )
    );
  };

  return (
    <>
      <div className="member-switcher">
        <label htmlFor="member-select">Viewing as:</label>
        <select
          id="member-select"
          value={selectedMemberId}
          onChange={(e) => setSelectedMemberId(Number(e.target.value))}
        >
          {members.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </div>

      <MemberDashboard
        member={selectedMember}
        workouts={workouts}
        onToggleWorkoutStatus={toggleWorkoutStatus}
      />
    </>
  );
}
