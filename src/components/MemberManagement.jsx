import { useState } from 'react';
import "./MemberManagement.css";

export default function MemberManagement({ members, workouts }) {
    const [selectedMemberId, setSelectedMemberId] = useState(null);

    function getMemberWorkouts(memberId) {
        return workouts.filter(
            (workout) => Number(workout.memberId) === Number(memberId)
        );
    }

    // Look up the selected member from props so edits reflect automatically
    const selectedMember = members.find(
        (member) => member.id === selectedMemberId
    );
    const selectedMemberWorkouts = selectedMember
        ? getMemberWorkouts(selectedMember.id)
        : [];

    return (
        <section className="member-management">
            <h2>Member Management</h2>

            {members.length === 0 ? (
                <p>No registered members to manage yet.</p>
            ) : (
                <table className="member-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Fitness Goal</th>
                            <th>Assigned Workouts</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {members.map((member) => (
                            <tr key={member.id}>
                                <td>{member.name}</td>
                                <td>{member.fitnessGoal}</td>
                                <td>{getMemberWorkouts(member.id).length}</td>
                                <td>
                                    <button
                                        type="button"
                                        className="member-action-btn"
                                        onClick={() => setSelectedMemberId(member.id)}
                                    >
                                        View    
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            {selectedMember && (
                <div className="member-details-card">
                    <h3>Member Details</h3>
                    <p><strong>Name:</strong> {selectedMember.name}</p>
                    <p><strong>Fitness Goal: </strong> {selectedMember.fitnessGoal}</p>

                    <h4>Assigned Workouts ({selectedMemberWorkouts.length})</h4>
                    {selectedMemberWorkouts.length === 0 ? (
                        <p>No workouts assigned to this member yet.</p>
                    ) : (
                        <ul>
                            {selectedMemberWorkouts.map((workout) => (
                                <li key={workout.id}>
                                    {workout.exerciseName} - {workout.sets} sets x {workout.reps} reps ({workout.weight} lbs) [{workout.status}]
                                </li>
                            ))}
                        </ul>
                    )}

                    <button
                        type="button"
                        className="member-action-btn"
                        onClick={() => setSelectedMemberId(null)}
                    >
                        Close
                    </button>
                </div>
            )}
        </section>
    );
}