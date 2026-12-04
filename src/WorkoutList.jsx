// WorkoutList displays a list of workouts with their details for the user to select from. It shows the exercise name, number of sets and reps, weight, assigned date, and status (completed or pending). The selected workout is highlighted for better visibility.

import React from "react";
import "./WorkoutList.css";
import { getExercise } from "./data/exercises";
import { formatWeight, formatDate } from "./data/gymData";

function WorkoutList({
  workouts,
  selectedId = null,
  onSelect,
  emptyMessage = "No workouts to show.",
}) {
  if (workouts.length === 0) {
    return <p className="workout-list__empty">{emptyMessage}</p>;
  }

  return (
    <ul className="workout-list">
      {workouts.map((workout) => {
        const exercise = getExercise(workout.exerciseId);
        const isSelected = workout.id === selectedId;

        return (
          <li key={workout.id}>
            <button
              type="button"
              className={`workout-row${isSelected ? " workout-row--selected" : ""}`}
              aria-pressed={isSelected}
              onClick={() => onSelect && onSelect(workout.id)}
            >
              <span className="workout-row__main">
                <span className="workout-row__name">
                  {exercise ? exercise.name : "Unknown exercise"}
                </span>
                <span className="workout-row__meta">
                  {workout.sets} sets × {workout.reps} {typeof workout.reps === "number" ? "reps" : ""}
                  {" · "}
                  {formatWeight(workout.weight)}
                  {" · Assigned "}
                  {formatDate(workout.assignedDate)}
                </span>
              </span>
              <span className={`status-badge status-badge--${workout.status}`}>
                {workout.status === "completed" ? "Completed" : "Pending"}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default WorkoutList;
