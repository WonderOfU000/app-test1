import { useEffect, useState } from 'react';
import { friendsApi } from '../api/friends';
import { useAuth } from '../context/AuthContext';

function DashboardPage() {
  const { user, token } = useAuth();
  const [friends, setFriends] = useState([]);
  const [incomingRequests, setIncomingRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadFriendsData = async () => {
    if (!token) return;

    setLoading(true);
    try {
      const [friendsData, requestsData] = await Promise.all([
        friendsApi.getFriends(token),
        friendsApi.getIncomingRequests(token),
      ]);

      setFriends(friendsData || []);
      setIncomingRequests(requestsData || []);
    } catch (error) {
      console.error('Failed to load friends data', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFriendsData();
  }, [token]);

  const handleAccept = async (requestId) => {
    try {
      await friendsApi.acceptRequest(requestId, token);
      await loadFriendsData();
    } catch (error) {
      console.error('Failed to accept friend request', error);
    }
  };

  const handleReject = async (requestId) => {
    try {
      await friendsApi.rejectRequest(requestId, token);
      await loadFriendsData();
    } catch (error) {
      console.error('Failed to reject friend request', error);
    }
  };

  return (
    <section className="dashboard-page">
      <div className="dashboard-banner">
        <div>
          <span className="eyebrow">Welcome back</span>
          <h1>Ready for your next run, {user?.username || 'Gamer'}?</h1>
        </div>
        <button className="btn-primary" type="button">
          Create squad
        </button>
      </div>

      <div className="dashboard-grid">
        <article className="dashboard-card dashboard-card--summary">
          <h2>User Summary</h2>
          <ul>
            <li><span>Email</span><strong>{user?.email}</strong></li>
            <li><span>Status</span><strong>Online</strong></li>
            <li><span>Rank</span><strong>Diamond</strong></li>
          </ul>
        </article>

        <article className="dashboard-card">
          <h2>Recent activity</h2>
          <div className="activity-list">
            <div className="activity-item"><span className="activity-dot" /> Joined Apex squad</div>
            <div className="activity-item"><span className="activity-dot" /> Accepted 2 friend requests</div>
            <div className="activity-item"><span className="activity-dot" /> Posted in Valorant lobby</div>
          </div>
        </article>

        <article className="dashboard-card">
          <h2>LFG Posts</h2>
          <p className="placeholder-copy">No active posts yet.</p>
        </article>

        <article className="dashboard-card">
          <h2>Friends</h2>
          {loading ? (
            <p className="placeholder-copy">Loading friends...</p>
          ) : friends.length > 0 ? (
            <div className="friend-list">
              {friends.map((friend) => (
                <div key={friend.request_id} className="friend-item">
                  <div>
                    <strong>{friend.username}</strong>
                    <span>{friend.email}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="placeholder-copy">Your friends list is empty.</p>
          )}
        </article>

        <article className="dashboard-card">
          <h2>Friend requests</h2>
          {loading ? (
            <p className="placeholder-copy">Loading requests...</p>
          ) : incomingRequests.length > 0 ? (
            <div className="friend-request-list">
              {incomingRequests.map((request) => (
                <div key={request.id} className="friend-request-item">
                  <div>
                    <strong>{request.username}</strong>
                    <span>{request.email}</span>
                  </div>
                  <div className="friend-request-actions">
                    <button className="btn-secondary friend-request-button" type="button" onClick={() => handleAccept(request.id)}>
                      Accept
                    </button>
                    <button className="btn-secondary friend-request-button friend-request-button--ghost" type="button" onClick={() => handleReject(request.id)}>
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="placeholder-copy">No pending friend requests.</p>
          )}
        </article>
      </div>
    </section>
  );
}

export default DashboardPage;
