
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

function LeagueDetailPage() {
  const { id } = useParams();

  const league = useSelector(state =>
    state.leagues.leagues.find(l => l.id == id)
  );

  const clubs = useSelector(state => state.clubs.clubs);
  const matchs = useSelector(state => state.matches.matchs);

  if (!league) {
    return (
      <div className="fifa-empty-page">
        <h2>Championnat introuvable</h2>
        <Link to="/leagues" className="fifa-cancel-btn">
          Retour aux championnats
        </Link>
      </div>
    );
  }

  const clubCount = clubs.filter(club =>
    club.leagueId == league.id
  ).length;

  const matchCount = matchs.filter(match =>
    match.leagueId == league.id
  ).length;

  return (
    <div className="league-detail-page">
      <Link to="/leagues" className="league-back-link">
        ← Retour aux championnats
      </Link>

      <div className="league-detail-hero">
        <div className="league-detail-logo">
          {league.logo ? (
            <img src={league.logo} alt={league.name} />
          ) : (
            <span>🏆</span>
          )}
        </div>

        <div className="league-detail-heading">
          <span className="fifa-label">COMPETITION CENTER</span>
          <h1>{league.name}</h1>
          <p>{league.country}</p>
          <span className={`league-status ${
            league.status === "active" ? "active" : "suspended"
          }`}>
            {league.status === "active" ? "Actif" : "Suspendu"}
          </span>
        </div>
      </div>

      <div className="league-season-card">
        <span>SAISON</span>
        <h2>
          {typeof league.season === "object" && league.season !== null
            ? league.season.display_name
            : league.season}
        </h2>
        <p>Année : {league.year}</p>
      </div>

      <div className="league-statistics">
        <div className="league-stat-card">
          <span>⚽</span>
          <div>
            <small>Nombre de matchs</small>
            <strong>{matchCount}</strong>
          </div>
        </div>

        <div className="league-stat-card">
          <span>🏟️</span>
          <div>
            <small>Nombre de clubs</small>
            <strong>{clubCount}</strong>
          </div>
        </div>
      </div>

      <div className="league-detail-actions">
        <Link to={`/leagues/${league.id}/edit`} className="fifa-add-btn">
          Modifier le championnat
        </Link>
      </div>
    </div>
  );
}

export default LeagueDetailPage;
