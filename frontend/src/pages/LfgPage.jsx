import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { lfgApi } from '../api/lfg';
import LFGCard from '../components/LFGCard';
import LFGForm from '../components/LFGForm';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

function LfgPage() {
  const { token, user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ game: '', platform: '', region: '' });
  const [form, setForm] = useState({ game: '', platform: '', rank: '', region: '', players_needed: 1, description: '', play_time: '' });
  const [submitLoading, setSubmitLoading] = useState(false);

  const loadPosts = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await lfgApi.getPosts();
      setPosts(data);
    } catch (err) {
      setError(err.message || 'Unable to load posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const gameMatch = filters.game ? post.game?.toLowerCase().includes(filters.game.toLowerCase()) : true;
      const platformMatch = filters.platform ? post.platform?.toLowerCase().includes(filters.platform.toLowerCase()) : true;
      const regionMatch = filters.region ? post.region?.toLowerCase().includes(filters.region.toLowerCase()) : true;
      return gameMatch && platformMatch && regionMatch;
    });
  }, [posts, filters]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleCreate = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitLoading(true);

    try {
      await lfgApi.createPost(
        {
          game: form.game,
          platform: form.platform,
          rank: form.rank,
          region: form.region,
          players_needed: Number(form.players_needed),
          description: form.description,
          play_time: form.play_time,
        },
        token
      );
      setForm({ game: '', platform: '', rank: '', region: '', players_needed: 1, description: '', play_time: '' });
      setShowForm(false);
      await loadPosts();
    } catch (err) {
      setError(err.message || 'Unable to create post');
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await lfgApi.deletePost(id, token);
      await loadPosts();
    } catch (err) {
      setError(err.message || 'Unable to delete post');
    }
  };

  return (
    <section className="lfg-page">
      <div className="lfg-header">
        <div>
          <span className="eyebrow">LFG</span>
          <h1>Looking for Group</h1>
        </div>
        <button className="btn-primary" onClick={() => setShowForm((prev) => !prev)}>
          {showForm ? 'Close' : 'Create Post'}
        </button>
      </div>

      {showForm ? (
        <LFGForm
          form={form}
          submitLoading={submitLoading}
          error={error}
          onChange={handleChange}
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      ) : null}

      <div className="lfg-controls">
        <input
          className="lfg-search"
          type="search"
          placeholder="Search by game or region"
          value={filters.game}
          onChange={(event) => setFilters({ ...filters, game: event.target.value })}
        />
        <div className="lfg-filter-row">
          <input className="lfg-filter" name="game" placeholder="Game" value={filters.game} onChange={(event) => setFilters({ ...filters, game: event.target.value })} />
          <input className="lfg-filter" name="platform" placeholder="Platform" value={filters.platform} onChange={(event) => setFilters({ ...filters, platform: event.target.value })} />
          <input className="lfg-filter" name="region" placeholder="Region" value={filters.region} onChange={(event) => setFilters({ ...filters, region: event.target.value })} />
        </div>
      </div>

      {error && !loading ? <ErrorMessage message={error} /> : null}

      {loading ? (
        <LoadingSpinner />
      ) : filteredPosts.length === 0 ? (
        <EmptyState title="No LFG posts found" description="Try adjusting your filters or create the first post for this group." />
      ) : (
        <div className="lfg-grid">
          {filteredPosts.map((post) => (
            <LFGCard key={post.id} post={post} isOwner={post.user_id === user?.id} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </section>
  );
}

export default LfgPage;
