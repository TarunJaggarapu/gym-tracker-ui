// ExerciseGuide provides a simple guide to common exercises, including their names, targeted muscle groups, and descriptions. It is designed to be a helpful resource for users looking to understand the basics of these exercises.

import "./ExerciseGuide.css";

import { exercises as defaultExercises } from "./data/exercises";

function ExerciseGuide({
  exercises = defaultExercises,
  title = "Exercise Guide",
  subtitle = "Learn the basics of popular exercises and the muscles they target.",
  headingTag: Heading = "h1",
}) {
  const ExerciseHeading = Heading === "h1" ? "h2" : "h3";

  return (
    <div className="exercise-guide">
      <Heading className="exercise-guide__title">{title}</Heading>
      <p className="exercise-guide__subtitle">
        {subtitle}
      </p>

      <div className="exercise-guide__grid">
        {exercises.map((exercise) => (
          <article key={exercise.id} className="exercise-card">
            <ExerciseHeading className="exercise-card__name">{exercise.name}</ExerciseHeading>
            <span className="exercise-card__badge">{exercise.muscleGroup}</span>
            <p className="exercise-card__description">{exercise.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default ExerciseGuide;
