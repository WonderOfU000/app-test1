import { useAuth } from '../context/AuthContext';

function ProfilePage() {
  const { user } = useAuth();

  return (
    <section className="profile-page">
      <div className="profile-card">
        <div className="profile-card__header">
          <span className="eyebrow">Profile</span>
          <h1>{user?.username}</h1>
        </div>
        <div className="profile-details">
          <div>
            <span>Email</span>
            <strong>{user?.email}</strong>
          </div>
          <div>
            <span>Member since</span>
            <strong>Recently joined</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProfilePage;
