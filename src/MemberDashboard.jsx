// MemberDashboard provides a dashboard view for a gym member, displaying their profile, workout stats, and assigned workouts. It allows the member to view details of their workouts and toggle their completion status. The component uses React hooks for state management and memoization to optimize performance.

import React, { useMemo, useState } from "react";
import "./MemberDashboard.css";
import WorkoutList from "./WorkoutList";
import WorkoutDetails from "./WorkoutDetails";
import MemberProfile from "./MemberProfile";
import ExerciseGuide from "./ExerciseGuide";
import { exercises } from "./data/exercises";

const NO_WORKOUTS_MESSAGE =
  "You don't have any workouts assigned yet. Check back soon or ask a trainer to assign your first workout.";

function MemberDashboard({ member, workouts, onToggleWorkoutStatus }) {
  const [selectedId, setSelectedId] = useState(null);

  // Only ever work with the selected member's workouts.
  const memberWorkouts = useMemo(
    () => workouts.filter((w) => w.memberId === member.id),
    [workouts, member.id]
  );

  // Counts are derived from the data on every render, so they always stay in sync.
  const total = memberWorkouts.length;
  const completed = memberWorkouts.filter((w) => w.status === "Completed").length;
  const pending = total - completed;

  const recentWorkouts = useMemo(
    () =>
      [...memberWorkouts]
        .sort((a, b) => b.assignedDate.localeCompare(a.assignedDate) || b.id - a.id)
        .slice(0, 3),
    [memberWorkouts]
  );

  // A selection that belongs to another member (or was removed) resolves to null.
  const selectedWorkout = memberWorkouts.find((w) => w.id === selectedId) || null;

  const assignedExercises = useMemo(() => {
    const names = new Set(memberWorkouts.map((w) => w.exerciseName.trim().toLowerCase()));
    return exercises.filter((e) => names.has(e.name.toLowerCase()));
  }, [memberWorkouts]);

  const firstName = member.name.split(" ")[0];

  return (
    <div className="member-dashboard">
      <header className="member-dashboard__header">
        <h1 className="member-dashboard__title">Welcome back, {firstName}!</h1>
        <p className="member-dashboard__subtitle">
          Here's an overview of your workouts and goals.
        </p>
      </header>

      <section className="member-dashboard__stats" aria-label="Workout summary">
        <div className="stat-card stat-card--goal">
          <span className="stat-card__label">Fitness goal</span>
          <span className="stat-card__value stat-card__value--text">{member.fitnessGoal}</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__label">Assigned workouts</span>
          <span className="stat-card__value" data-testid="total-count">{total}</span>
        </div>
        <div className="stat-card stat-card--completed">
          <span className="stat-card__label">Completed</span>
          <span className="stat-card__value" data-testid="completed-count">{completed}</span>
        </div>
        <div className="stat-card stat-card--pending">
          <span className="stat-card__label">Pending</span>
          <span className="stat-card__value" data-testid="pending-count">{pending}</span>
        </div>
      </section>

      <div className="member-dashboard__columns">
        <section className="panel">
          <h2 className="panel__title">Recently assigned</h2>
          <WorkoutList
            workouts={recentWorkouts}
            selectedId={selectedId}
            onSelect={setSelectedId}
            emptyMessage={NO_WORKOUTS_MESSAGE}
          />
        </section>

        <section className="panel">
          <h2 className="panel__title">My profile</h2>
          <MemberProfile member={member} />
        </section>
      </div>

      <section className="panel">
        <h2 className="panel__title">My workouts</h2>
        <div className="member-dashboard__workouts">
          <WorkoutList
            workouts={memberWorkouts}
            selectedId={selectedId}
            onSelect={setSelectedId}
            emptyMessage={NO_WORKOUTS_MESSAGE}
          />
          {total > 0 && (
            <div className="member-dashboard__details">
              <WorkoutDetails workout={selectedWorkout} onToggleStatus={onToggleWorkoutStatus} />
            </div>
          )}
        </div>
      </section>

      {assignedExercises.length > 0 && (
        <section className="panel">
          <ExerciseGuide
            exercises={assignedExercises}
            title="Exercises in your plan"
            subtitle="Learn how to perform each exercise and which muscles it targets."
            headingTag="h2"
          />
        </section>
      )}
    </div>
  );
}

export default MemberDashboard;
