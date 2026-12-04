// This file contains a list of gym members and their associated workouts. It also provides utility functions to format weight and date values for display purposes.

export const members = [
  {
    id: 1,
    name: "Jordan Rivera",
    fitnessGoal: "Build muscle mass",
    email: "jordan.rivera@example.com",
    plan: "Premium",
    memberSince: "2025-03-14",
  },
  {
    id: 2,
    name: "Priya Patel",
    fitnessGoal: "Improve core strength and endurance",
    email: "priya.patel@example.com",
    plan: "Standard",
    memberSince: "2025-08-02",
  },
  {
    // Has no workouts assigned, to demonstrate the empty state.
    id: 3,
    name: "Marcus Lee",
    fitnessGoal: "Lose 10 lb",
    email: "marcus.lee@example.com",
    plan: "Standard",
    memberSince: "2026-10-30",
  },
];

// status is "pending" or "completed". weight is in lb (0 = bodyweight).
// reps may be a number or a string such as "45 sec" for timed holds.
export const initialWorkouts = [
  { id: 101, memberId: 1, exerciseId: 1, sets: 4, reps: 8, weight: 185, status: "completed", assignedDate: "2026-11-16" },
  { id: 102, memberId: 1, exerciseId: 2, sets: 4, reps: 6, weight: 155, status: "completed", assignedDate: "2026-11-17" },
  { id: 103, memberId: 1, exerciseId: 3, sets: 3, reps: 5, weight: 225, status: "pending", assignedDate: "2026-11-19" },
  { id: 104, memberId: 1, exerciseId: 4, sets: 3, reps: 10, weight: 85, status: "pending", assignedDate: "2026-11-20" },
  { id: 105, memberId: 1, exerciseId: 5, sets: 3, reps: "45 sec", weight: 0, status: "pending", assignedDate: "2026-11-21" },

  { id: 201, memberId: 2, exerciseId: 5, sets: 3, reps: "60 sec", weight: 0, status: "completed", assignedDate: "2026-11-18" },
  { id: 202, memberId: 2, exerciseId: 1, sets: 3, reps: 12, weight: 95, status: "pending", assignedDate: "2026-11-20" },
  { id: 203, memberId: 2, exerciseId: 2, sets: 3, reps: 10, weight: 65, status: "pending", assignedDate: "2026-11-22" },
];

export const formatWeight = (weight) => (weight > 0 ? `${weight} lb` : "Bodyweight");

export const formatDate = (isoDate) =>
  new Date(`${isoDate}T00:00:00`).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
