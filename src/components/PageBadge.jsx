// The little tilted tarot card + title at the top of Skills, Projects and Contact.
export default function PageBadge({ art, alt, eyebrow, title }) {
  return (
    <div className="card-badge">
      <img src={art} alt={alt} />
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-title">{title}</h1>
      </div>
    </div>
  );
}
