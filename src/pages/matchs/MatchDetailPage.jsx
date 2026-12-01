
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

function MatchDetailPage() {
  const { id } = useParams();

  const m = useSelector(state =>
    state.matches.matchs.find(match => match.id == id)
  );

  const clubs = useSelector(state => state.clubs.clubs);
  const leagues = useSelector(state => state.leagues.leagues);
  const players = useSelector(state => state.players.players);

  if (!m) {
    return (
      <div className="fifa-empty-page">
        <h2>Match introuvable</h2>
        <Link to="/matchs" className="fifa-cancel-btn">
          Retour aux matchs
        </Link>
      </div>
    );
  }

  const home = clubs.find(club => club.id == m.homeClubId);
  const away = clubs.find(club => club.id == m.awayClubId);
  const league = leagues.find(l => l.id == m.leagueId);

  const scorers = players.filter(player =>
    m.scorers.includes(player.id)
  );

  return (
    <div className="match-detail-page">
      <Link to="/matchs" className="match-back-link">
        ← Retour aux matchs
      </Link>

      <div className="match-detail-hero">
        <span className="fifa-label">MATCH CENTER</span>
        <h1>Détails du match</h1>
        <p>{league?.name}</p>
      </div>

      <div className="match-score-card">
        <div className="match-status">
          <span className={`match-status-dot ${
            m.status === "Terminé" ? "is-finished" :
            m.status === "En cours" ? "is-live" : ""
          }`}></span>
          {m.status}
        </div>

        <div className="match-scoreboard">
          <div className="match-score-team">
            <div className="match-team-symbol">🏟️</div>
            <h2>{home?.name}</h2>
            <span>DOMICILE</span>
          </div>

          <div className="match-score-number">
            <strong>{m.homeScore ?? 0}</strong>
            <span>:</span>
            <strong>{m.awayScore ?? 0}</strong>
          </div>

          <div className="match-score-team">
            <div className="match-team-symbol">🏟️</div>
            <h2>{away?.name}</h2>
            <span>EXTÉRIEUR</span>
          </div>
        </div>

        <div className="match-date">
          📅 {m.date.replace("T", " ")}
        </div>
      </div>

      <div className="match-info-grid">
        <div className="match-info-card">
          <span>🏆</span>
          <small>Championnat</small>
          <strong>{league?.name || "-"}</strong>
        </div>

        <div className="match-info-card">
          <span>🌍</span>
          <small>Pays</small>
          <strong>{league?.country || "-"}</strong>
        </div>

        <div className="match-info-card">
          <span>⏱️</span>
          <small>Durée</small>
          <strong>{m.duration} min</strong>
        </div>
      </div>

      <div className="match-scorers-card">
        <div className="match-detail-section-heading">
          <h2>Buteurs</h2>
          <span>{scorers.length} joueur(s)</span>
        </div>

        {scorers.length === 0 ? (
          <p className="match-no-scorers">Aucun buteur enregistré.</p>
        ) : (
          <div className="match-scorers-list">
            {scorers.map(player => (
              <div className="match-scorer" key={player.id}>
                <span>⚽</span>
                <strong>{player.name}</strong>
                <small>{player.position}</small>
              </div>
            ))}
          </div>
        )}
      </div>

      <Link to={`/matchs/${m.id}/edit`} className="match-edit-btn">
        Modifier le match
      </Link>
    </div>
  );
}

export default MatchDetailPage;
