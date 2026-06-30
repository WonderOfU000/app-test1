function LFGForm({ form, submitLoading, error, onChange, onSubmit, onCancel }) {
  return (
    <div className="lfg-create-card">
      <h2>Create an LFG post</h2>
      <form className="lfg-form" onSubmit={onSubmit}>
        <div className="lfg-form__grid">
          <label>
            <span>Game</span>
            <input name="game" value={form.game} onChange={onChange} placeholder="Valorant" />
          </label>
          <label>
            <span>Platform</span>
            <input name="platform" value={form.platform} onChange={onChange} placeholder="PC" />
          </label>
          <label>
            <span>Rank</span>
            <input name="rank" value={form.rank} onChange={onChange} placeholder="Gold" />
          </label>
          <label>
            <span>Region</span>
            <input name="region" value={form.region} onChange={onChange} placeholder="NA" />
          </label>
          <label>
            <span>Players needed</span>
            <input type="number" min="1" max="10" name="players_needed" value={form.players_needed} onChange={onChange} />
          </label>
          <label>
            <span>Play time</span>
            <input name="play_time" value={form.play_time} onChange={onChange} placeholder="Tonight 8 PM" />
          </label>
        </div>
        <label>
          <span>Description</span>
          <textarea name="description" value={form.description} onChange={onChange} rows="4" placeholder="Looking for 2 ranked players for a casual grind..." />
        </label>
        {error ? <p className="auth-message">{error}</p> : null}
        <div className="lfg-form__actions">
          <button className="btn-secondary" type="button" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn-primary" type="submit" disabled={submitLoading}>
            {submitLoading ? 'Posting...' : 'Post LFG'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default LFGForm;
