import { useState } from 'react';
import "./MemberManagement.css";

export default function MemberManagement({ members, workouts, onUpdateMember }) {
    const [selectedMemberId, setSelectedMemberId] = useState(null);
    const [editingMemberId, setEditingMemberId] = useState(null);
    const [editName, setEditName] = useState('');
    const [editGoal, setEditGoal] = useState('');
    const [editError, setEditError] = useState('');

    // Helper function to get a given member's workouts by id number
    function getMemberWorkouts(memberId) {
        return workouts.filter(
            (workout) => Number(workout.memberId) === Number(memberId)
        );
    }

    // If you're editing a member, grab the current member variable values and store them
    function startEditing(member) {
        setEditingMemberId(member.id);
        setEditName(member.name);
        setEditGoal(member.fitnessGoal);
        setEditError('');
    }

    // Editing member information
    function handleSaveEdit(e) {
        // prevent default browser page reload on form submit
        e.preventDefault();

        // prevent editing if either name or goal is unpopulated
        if (!editName.trim() || !editGoal.trim()) {
            setEditError('Both Name and Fitness Goal are required.');
            return;
        }

        // update the member info
        onUpdateMember(editingMemberId, {
            name: editName.trim(),
            fitnessGoal: editGoal.trim(),
        });

        // reset editing vars when done
        setEditingMemberId(null);
        setEditError('');
    }

    // Canceling member edit
    function handleCancelEdit() {
        setEditingMemberId(null);
        setEditError('');
    }

    // Look up the selected member so edits reflect automatically
    const selectedMember = members.find(
        (member) => member.id === selectedMemberId
    );
    const selectedMemberWorkouts = selectedMember
        ? getMemberWorkouts(selectedMember.id)
        : [];

    return (
        <section className="member-management">
            <h2>Member Management</h2>

            {/* HANDLE IF NO MEMBERS EXIST */}
            {members.length === 0 ? (
                <p>No registered members to manage yet.</p>
            ) : (
                // ELSE DISPLAY MEMBER TABLE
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
                        {/* ASSIGN ID, NAME, GOAL, AND ACTION BUTTONS TO A ROW ON THE TABLE, LOOP THROUGH ALL MEMBERS */}
                        {members.map((member) => (
                            <tr key={member.id}>
                                <td>{member.name}</td>
                                <td>{member.fitnessGoal}</td>
                                <td>{getMemberWorkouts(member.id).length}</td>
                                <td>
                                    {/* VIEW BUTTON FOR ASSIGNED WORKOUTS */}
                                    <button
                                        type="button"
                                        className="member-action-btn"
                                        onClick={() => setSelectedMemberId(member.id)}
                                    >
                                        View    
                                    </button>
                                    {/* EDIT BUTTON TO CHANGE VALUES */}
                                    <button
                                        type="button"
                                        className="member-action-btn"
                                        onClick={() => startEditing(member)}
                                    >
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
            
            {/* ONLY RENDER THE EDIT FORM WHEN A MEMBER IS ACTIVELY BEING EDITED */}
            {editingMemberId !== null && (
                // OPEN AN EDITING FORM FOR SPECIFIC USER
                <form className="member-edit-form" onSubmit={handleSaveEdit}>
                    <h3>Edit Member</h3>

                    {/* EDIT NAME */}
                    <div className="member-edit-field">
                        <label htmlFor="edit-member-name">Name</label>
                        <input
                            id="edit-member-name"
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                        />
                    </div>

                    {/* EDIT GOAL */}
                    <div className="member-edit-field">
                        <label htmlFor="edit-member-goal">Fitness Goal</label>
                        <input
                            id="edit-member-goal"
                            type="text"
                            value={editGoal}
                            onChange={(e) => setEditGoal(e.target.value)}
                        />
                    </div>

                    {/* IF AN ERROR EXISTS, DISPLAY ERROR */}
                    {editError && <p className="member-edit-error">{editError}</p>}

                    {/* ACTION BUTTON FOR SAVING CHANGES */}
                    <button type="submit" className="member-action-btn">
                        Save
                    </button>

                    {/* ACTION BUTTON FOR CANCELING THE EDIT*/}
                    <button
                        type="button"
                        className="member-action-btn"
                        onClick={handleCancelEdit}
                    >
                        Cancel
                    </button>
                </form>
            )}


            {/* VIEW MEMBER DETAILS CARD */}
            {selectedMember && (
                <div className="member-details-card">
                    <h3>Member Details</h3>
                    <p><strong>Name:</strong> {selectedMember.name}</p>
                    <p><strong>Fitness Goal: </strong> {selectedMember.fitnessGoal}</p>

                    <h4>Assigned Workouts ({selectedMemberWorkouts.length})</h4>

                    {/* ENSURE WORKOUTS FOR THE SELECTED USER ACTUALLY EXIST */}
                    {selectedMemberWorkouts.length === 0 ? (
                        <p>No workouts assigned to this member yet.</p>
                    ) : (
                        // DISPLAY ALL WORKOUTS IN AN UNORDERED LIST
                        <ul>
                            {selectedMemberWorkouts.map((workout) => (
                                <li key={workout.id}>
                                    {workout.exerciseName} - {workout.sets} sets x {workout.reps} reps ({workout.weight} lbs) [{workout.status}]
                                </li>
                            ))}
                        </ul>
                    )}

                    {/* ACTION BUTTON TO CLOSE THE DETAILS CARD */}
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