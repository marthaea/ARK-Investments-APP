import React, { useEffect, useState } from "react";
import { fetchUserProfile, createUserProfile } from "./userservice";
import { onAuthStateChanged } from "firebase/auth";
import { Link } from "react-router-dom";
import { auth } from "./firebase";
import "./profile.css"; // Import the external CSS

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);

  // auth.currentUser is empty for a moment after a page load, so wait for
  // Firebase to say who is signed in before loading the profile.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setLoading(true);
      setError("");
      try {
        if (currentUser) {
          const userProfile = await fetchUserProfile(currentUser.uid);
          setProfile(userProfile ?? { email: currentUser.email ?? "" });
        } else {
          setProfile(null);
        }
      } catch (err) {
        setError("Failed to load profile");
        console.error(err);
      } finally {
        setLoading(false);
      }
    });
    return unsubscribe;
  }, []);

  const handleUpdateProfile = async () => {
    const userId = auth.currentUser?.uid;
    if (userId) {
      try {
        await createUserProfile(userId, { ...profile });
        alert("Profile updated!");
      } catch (err) {
        setError("Failed to update profile");
        console.error(err);
      }
    }
  };

  if (loading) return <p>Loading profile...</p>;
  if (error) return <p>{error}</p>;
  if (!user) {
    return (
      <div className="profile-page">
        <div className="profile-overlay"></div>
        <div className="profile-container">
          <h1>Profile</h1>
          <p>
            Please <Link to="/login">log in</Link> to see your profile.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-overlay"></div> {/* Green overlay */}
      <div className="profile-container">
        <h1>Profile</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleUpdateProfile();
          }}
        >
          <label>
            Name:
            <input
              type="text"
              value={profile?.name || ""}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            />
          </label>
          <br />
          <label>
            Email:
            <input 
              type="email" 
              value={profile?.email || ""}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            />
          </label>
          <br />
          <button type="submit">Update Profile</button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
