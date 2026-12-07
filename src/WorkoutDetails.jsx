// WorkoutDetails displays detailed information about a selected workout, including the exercise name, muscle group, sets, reps, weight, description, and assigned date. It also provides a button to toggle the workout's completion status. The component uses React props to receive the workout data and a callback function for toggling the status.

import React from "react";
import { exercises } from "./data/exercises";
import { formatWeight, formatDate } from "./data/gymData";

function WorkoutDetails({ workout, onToggleStatus }) {
  if (!workout) {
    return <p className="workout-details__placeholder">Select a workout to see its details.</p>;
  }

  const exercise = exercises.find(
    (entry) => entry.name.toLowerCase() === workout.exerciseName.trim().toLowerCase()
  );
  const isCompleted = workout.status === "Completed";

  return (
    <div className="workout-details">
      <h3 className="workout-details__name">{workout.exerciseName}</h3>
      {exercise && <span className="workout-details__muscle">{exercise.muscleGroup}</span>}

      <dl className="workout-details__stats">
        <div>
          <dt>Sets</dt>
          <dd>{workout.sets}</dd>
        </div>
        <div>
          <dt>Reps</dt>
          <dd>{workout.reps}</dd>
        </div>
        <div>
          <dt>Weight</dt>
          <dd>{formatWeight(workout.weight)}</dd>
        </div>
      </dl>

      {exercise && <p className="workout-details__description">{exercise.description}</p>}

      <p className="workout-details__assigned">Assigned {formatDate(workout.assignedDate)}</p>

      {onToggleStatus && (
        <button
          type="button"
          className={`workout-details__toggle${isCompleted ? " workout-details__toggle--undo" : ""}`}
          onClick={() => onToggleStatus(workout.id)}
        >
          {isCompleted ? "Mark as pending" : "Mark as completed"}
        </button>
      )}
    </div>
  );
}

export default WorkoutDetails;
