
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

function ClubDetailPage() {
  const { id } = useParams();

  const club = useSelector(state =>
    state.clubs.clubs.find(c => c.id == id)
  );

  const leagues = useSelector(state => state.leagues.leagues);
  const players = useSelector(state => state.players.players);
  const matchs = useSelector(state => state.matches.matchs);

  if (!club) {
    return (
      <div className="fifa-empty-page">
        <h2>Club introuvable</h2>
        <Link to="/clubs" className="fifa-cancel-btn">
          Retour aux clubs
        </Link>
      </div>
    );
  }

  const league = leagues.find(l => l.id == club.leagueId);

  const squad = players.filter(player =>
    player.clubId == club.id
  );

  const played = matchs.filter(match =>
    match.status === "Terminé" &&
    (match.homeClubId == club.id || match.awayClubId == club.id)
  );

  const wins = played.filter(match =>
    (match.homeClubId == club.id && match.homeScore > match.awayScore) ||
    (match.awayClubId == club.id && match.awayScore > match.homeScore)
  ).length;

  return (
    <div className="club-detail-page">
      <Link to="/clubs" className="club-back-link">
        ← Retour aux clubs
      </Link>

      <div className="club-detail-hero">
        <div className="club-detail-logo">
          {club.logo ? (
            <img src={club.logo} alt={club.name} />
          ) : (
            <span>🏟️</span>
          )}
        </div>

        <div className="club-detail-heading">
          <span className="fifa-label">CLUB CENTER</span>
          <h1>{club.name}</h1>
          <p>{club.abbreviation} · {club.city}, {club.country}</p>
          <span className="club-league-name">
            🏆 {league ? league.name : "Non défini"}
          </span>
        </div>
      </div>

      <div className="club-statistics">
        <div className="club-stat-card">
          <span>👤</span>
          <div>
            <small>Joueurs</small>
            <strong>{squad.length}</strong>
          </div>
        </div>

        <div className="club-stat-card">
          <span>⚽</span>
          <div>
            <small>Matchs joués</small>
            <strong>{played.length}</strong>
          </div>
        </div>

        <div className="club-stat-card">
          <span>🏆</span>
          <div>
            <small>Matchs gagnés</small>
            <strong>{wins}</strong>
          </div>
        </div>
      </div>

      <div className="club-squad-section">
        <div className="club-squad-heading">
          <div>
            <span className="fifa-label">TEAM ROSTER</span>
            <h2>Effectif du club</h2>
          </div>
          <span>{squad.length} joueur(s)</span>
        </div>

        {squad.length === 0 ? (
          <div className="club-empty">
            <span>👤</span>
            <p>Aucun joueur dans ce club.</p>
          </div>
        ) : (
          <div className="club-squad-grid">
            {squad.map(player => (
              <div className="club-player-card" key={player.id}>
                <div className="club-player-photo">
                  {player.photo ? (
                    <img src={player.photo} alt={player.name} />
                  ) : (
                    <span>👤</span>
                  )}
                </div>

                <div className="club-player-info">
                  <span>#{player.number}</span>
                  <h3>{player.name}</h3>
                  <p>{player.position}</p>
                </div>

                <div className="club-player-actions">
                  <Link
                    to={`/players/${player.id}`}
                    className="league-detail-btn"
                  >
                    Détail
                  </Link>

                  <Link
                    to={`/players/${player.id}/edit`}
                    className="league-edit-btn"
                  >
                    Modifier
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Link to={`/clubs/${club.id}/edit`} className="fifa-add-btn">
        Modifier le club
      </Link>
    </div>
  );
}

export default ClubDetailPage;
