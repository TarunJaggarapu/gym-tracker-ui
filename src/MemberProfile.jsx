// MemberProfile component displays the profile information of a gym member, including their name, fitness goal, email, membership plan, and the date they joined. It also generates initials from the member's name to display as an avatar. The component uses a definition list (dl) to semantically group the member's information.

import React from "react";
import { formatDate } from "./data/gymData";

function MemberProfile({ member }) {
  const initials = member.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <section className="member-profile" aria-label="Member profile">
      <div className="member-profile__avatar" aria-hidden="true">
        {initials}
      </div>
      <dl className="member-profile__fields">
        <div>
          <dt>Name</dt>
          <dd>{member.name}</dd>
        </div>
        <div>
          <dt>Fitness goal</dt>
          <dd>{member.fitnessGoal}</dd>
        </div>
        {member.email && (
          <div>
            <dt>Email</dt>
            <dd>{member.email}</dd>
          </div>
        )}
        {member.plan && (
          <div>
            <dt>Membership</dt>
            <dd>{member.plan}</dd>
          </div>
        )}
        {member.memberSince && (
          <div>
            <dt>Member since</dt>
            <dd>{formatDate(member.memberSince)}</dd>
          </div>
        )}
      </dl>
    </section>
  );
}

export default MemberProfile;
