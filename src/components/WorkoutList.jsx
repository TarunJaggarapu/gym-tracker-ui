import { useState } from 'react';
import WorkoutCompletion from './WorkoutCompletion';
import MemberProgress from './MemberProgress';
function WorkoutList({ members = [], memberId, workouts, onToggle }) {
  const [selectedMember, setSelectedMember] = useState("");

  const visibleMemberId = memberId ?? selectedMember;
  const filteredWorkouts = workouts.filter(
    (workout) => String(workout.memberId) === String(visibleMemberId)
  );

  return (
    <div>
      <h2>My Assigned Workouts</h2>

      {memberId == null && (
        <div>
          <label htmlFor="view-member">Select Member: </label>
          <select
            id="view-member"
            value={selectedMember}
            onChange={(e) => setSelectedMember(e.target.value)}
          >
            <option value="">Select a member</option>

            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <ul>
        {filteredWorkouts.map((workout) => (
          <li key={workout.id}>
            <h3>{workout.exerciseName}</h3>
            <p>Sets: {workout.sets}</p>
            <p>Reps: {workout.reps}</p>
            <p>Weight: {workout.weight} lbs</p>
            <p>Status: {workout.status || "Pending"}</p>

            <WorkoutCompletion
              workout={workout}
              onToggle={onToggle}
            />
          </li>
        ))}
      </ul>
      {visibleMemberId && (
        <MemberProgress workouts={filteredWorkouts} />
      )}
    </div>
  );
}

export default WorkoutList;