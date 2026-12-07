
import { useState, useRef } from 'react';
import { GymTrackerUI } from './pages/gymtrackerui';
import WorkoutForm from './components/WorkoutForm';
import { MemberProfileForm } from './components/MemberProfileForm';
import ExerciseGuide from './ExerciseGuide';
import WorkoutList from './components/WorkoutList';
import RoleSelector from './components/RoleSelector';
import RoleNavigation from './components/RoleNavigation';
import OwnerWorkoutManagement from './components/OwnerWorkoutManagement';
import GymOwnerDashboard from './components/GymOwnerDashboard';
import MemberManagement from './components/MemberManagement';

import MemberDashboard from './MemberDashboard';
import MemberProfile from './MemberProfile';
import MemberProgress from './components/MemberProgress';

export function App() {
  const [members, setMembers] = useState([]);
  const [workouts, setWorkouts] = useState([]);
  const nextWorkoutId = useRef(1);
  const [selectedMemberId, setSelectedMemberId] = useState(null);

  // Remember the selected role.
  const [role, setRole] = useState("Member");

  // Remember the selected section for each role.
  const [activeSections, setActiveSections] = useState({
    Member: "Home",
    Owner: "Dashboard"
  });

  const activeSection = activeSections[role];
  const selectedMember = members.find((member) => member.id === selectedMemberId) ?? members[0];

  function changeSection(section) {
    setActiveSections((previous) => ({
      ...previous,
      [role]: section
    }));
  }

  function addMember(profile) {
    setMembers((previousMembers) => [
      ...previousMembers,
      { id: previousMembers.length + 1, ...profile }
    ]);
  }

  function updateMember(memberId, updatedDetails) {
    setMembers((previousMembers) =>
      previousMembers.map((member) =>
        member.id === memberId
          ? { ...member, ...updatedDetails }
          : member
      )
    );
  }

  function updateMember(memberId, updatedDetails) {
    setMembers((previousMembers) =>
      previousMembers.map((member) =>
        member.id === memberId
          ? { ...member, ...updatedDetails }
          : member
      )
    );
  }

  function addWorkout(workout) {
    const newWorkout = {
      id: nextWorkoutId.current++,
      memberId: workout.memberId,
      exerciseName: workout.exerciseName,
      sets: workout.sets,
      reps: workout.reps,
      weight: workout.weight,
      status: "Pending",
      assignedDate: new Date().toLocaleDateString("sv-SE")
    };

    setWorkouts((previousWorkouts) => [...previousWorkouts, newWorkout]);
  }

  function toggleWorkoutStatus(workoutId) {
    setWorkouts((currentWorkouts) =>
      currentWorkouts.map((workout) =>
        workout.id === workoutId
          ? {
              ...workout,
              status: workout.status === "Completed"
                ? "Pending"
                : "Completed"
            }
          : workout
      )
    );
  }

  function updateWorkout(workoutId, updatedDetails) {
    setWorkouts((previousWorkouts) =>
      previousWorkouts.map((workout) =>
        workout.id === workoutId
          ? { ...workout, ...updatedDetails }
          : workout
      )
    );
  }

  function deleteWorkout(workoutId) {
    setWorkouts((previousWorkouts) =>
      previousWorkouts.filter(
        (workout) => workout.id !== workoutId
      )
    );
  }

  function renderSection() {
    if (role === "Owner") {
      switch (activeSection) {
        case "Dashboard":
          return (
            <GymOwnerDashboard
                members={members}
                workouts={workouts}
            />
          );


        case "Members":
          return (
            <>
              <MemberManagement
                members={members}
                workouts={workouts}
                onUpdateMember={updateMember}
              />
              <MemberProfileForm onAddMember={addMember} />
            </>
          );

        case "Assign Workout":
          return (
            <>
              <h3>Assign Workout</h3>
              <WorkoutForm
                members={members}
                onAddWorkout={addWorkout}
              />
            </>
          );

        case "All Workouts":
          return (
            <>
              <h3>All Workouts</h3>

              <OwnerWorkoutManagement
                members={members}
                workouts={workouts}
                onUpdateWorkout={updateWorkout}
                onDeleteWorkout={deleteWorkout}
              />

              <WorkoutList
                members={members}
                workouts={workouts}
                onToggle={toggleWorkoutStatus}
              />
            </>
          );

        default:
          return null;
      }
    }

    if (!selectedMember && activeSection !== "Profile" && activeSection !== "Exercise Guide") {
      return <p>Register a member in Profile to get started.</p>;
    }

    switch (activeSection) {
      case "Home":
        return (
          <MemberDashboard
            key={selectedMember.id}
            member={selectedMember}
            workouts={workouts}
            onToggleWorkoutStatus={toggleWorkoutStatus}
          />
        );

      case "My Workouts":
        return (
          <>
            <h3>My Workouts</h3>
            <WorkoutList
              memberId={selectedMember.id}
              workouts={workouts}
              onToggle={toggleWorkoutStatus}
            />
          </>
        );

      case "Progress":
        return (
          <MemberProgress
            workouts={workouts.filter((workout) => workout.memberId === selectedMember.id)}
          />
        );

      case "Exercise Guide":
        return <ExerciseGuide />;

      case "Profile":
        return (
          <>
            <h3>My Profile</h3>
            {selectedMember && <MemberProfile member={selectedMember} />}
            <MemberProfileForm onAddMember={addMember} />
          </>
        );

      default:
        return null;
    }
  }

  return (
    <GymTrackerUI>
      <div>
        <h2>Gym Workout Tracker</h2>
        <p>Welcome to the Gym Workout Tracker!</p>

        <RoleSelector
          role={role}
          onRoleChange={setRole}
        />

        <RoleNavigation
          role={role}
          activeSection={activeSection}
          onSectionChange={changeSection}
        />

        {role === "Member" && (
          <div className="member-switcher">
            <label htmlFor="member-select">Viewing as:</label>
            <select
              id="member-select"
              value={selectedMember?.id ?? ""}
              disabled={!selectedMember}
              onChange={(event) => setSelectedMemberId(Number(event.target.value))}
            >
              {!selectedMember && <option value="">No registered members</option>}
              {members.map((member) => (
                <option key={member.id} value={member.id}>{member.name}</option>
              ))}
            </select>
          </div>
        )}

        {renderSection()}
      </div>
    </GymTrackerUI>
  );
}
