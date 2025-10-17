import React from "react";

const ProfileCard = (props) => {
  const { name, age, bio } = props; // destructure props
  return (
    <div className="profile-card">
      <h3>Name: {name}</h3>
      <p>Age: {age}</p>
      <p>Bio: {bio}</p>
    </div>
  );
};

export default ProfileCard;
