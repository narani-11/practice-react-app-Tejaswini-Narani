import React from "react";
import ProfileCard from "./ProfileCard";

const ProfileContainer = () => {
  // Example profile data
  const profiles = [
    { name: "Alex", age: 25, bio: "A software engineer who loves hiking." },
    {
      name: "Taylor",
      age: 30,
      bio: "A designer passionate about photography.",
    },
    { name: "Jordan", age: 28, bio: "A teacher who enjoys traveling." },
  ];

  return (
    <div className="profile-container">
      <h2>User Profiles</h2>
      {profiles.map((profile, index) => (
        <ProfileCard
          key={index}
          name={profile.name}
          age={profile.age}
          bio={profile.bio}
        />
      ))}
    </div>
  );
};

export default ProfileContainer;
