import { use, useEffect, useState } from "react";

import axios from "axios";
import { Authcontex } from "../../Contex/Authcontex";

const MyProfile = () => {
  const { user } = use(Authcontex);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user?.email) return;

    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `https://library-management-system-server-blush.vercel.app/users/${encodeURIComponent(
            user.email
          )}`
        );
        setProfile(res.data);
      } catch (err) {
        setError("Failed to fetch profile");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user?.email]);

  if (loading) return <p>Loading profile...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4">My Profile</h2>
      {profile ? (
        <div className="flex flex-col items-center">
          <img
            src={profile.photo}
            alt={profile.name}
            className="w-32 h-32 rounded-full object-cover mb-4"
          />
          <p>
            <strong>Name:</strong> {profile.name}
          </p>
          <p>
            <strong>Email:</strong> {profile.email}
          </p>
          <p>
            <strong>Role:</strong> {profile.role || "user"}
          </p>
          {/* Add more fields if needed */}
        </div>
      ) : (
        <p>No profile data found.</p>
      )}
    </div>
  );
};

export default MyProfile;
