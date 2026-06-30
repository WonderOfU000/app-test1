function LFGCard({ post, isOwner, onDelete }) {
  return (
    <article className="lfg-card" key={post.id}>
      <div className="lfg-card__top">
        <div>
          <span className="eyebrow">{post.game}</span>
          <h3>{post.username}</h3>
        </div>
        {isOwner ? (
          <button className="lfg-delete" onClick={() => onDelete(post.id)}>
            Delete
          </button>
        ) : null}
      </div>
      <p className="lfg-card__rank">{post.rank}</p>
      <p className="lfg-card__description">{post.description}</p>
      <div className="lfg-card__meta">
        <span>{post.platform}</span>
        <span>{post.region}</span>
        <span>{post.players_needed} needed</span>
      </div>
      <div className="lfg-card__footer">
        <span>{post.play_time}</span>
        <button className="btn-secondary lfg-join">Join</button>
      </div>
    </article>
  );
}

export default LFGCard;
