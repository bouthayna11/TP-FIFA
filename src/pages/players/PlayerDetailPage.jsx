
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

function PlayerDetailPage() {

  const { id } = useParams();

  const player = useSelector(state =>
    state.players.players.find(p => p.id == id)
  );

  const clubs = useSelector(state => state.clubs.clubs);
  const matchs = useSelector(state => state.matches.matchs);

  if (!player) {
    return (
      <div className="container">
        <p>Joueur introuvable.</p>
        <Link to="/players">Retour aux joueurs</Link>
      </div>
    );
  }

  const club = clubs.find(c =>
    c.id == player.clubId
  );

  const played = matchs.filter(match =>
    match.status === "Terminé" &&
    (match.homeClubId == player.clubId ||
     match.awayClubId == player.clubId)
  ).length;

  const goals = matchs.reduce((sum, match) => {
    const scorers = match.scorers || [];

    return sum + scorers.filter(id =>
      id == player.id
    ).length;

  }, 0);

  return (
    <div className="player-detail-page">

      {/* BACK BUTTON */}
      <Link to="/players" className="player-back-btn">
        ← Retour aux joueurs
      </Link>


      {/* PLAYER PROFILE */}
      <div className="player-profile-card">

        <div className="player-profile-left">

          <span className="fifa-label">
            EA SPORTS FC • PLAYER PROFILE
          </span>

          <div className="player-rating">
            <span>PLAYER</span>
            <strong>#{player.number}</strong>
            <span>{player.position}</span>
          </div>

          <div className="player-profile-photo">

            {player.photo ? (
              <img
                src={player.photo}
                alt={player.name}
              />
            ) : (
              <span>👤</span>
            )}

          </div>

        </div>


        <div className="player-profile-info">

          <span className="fifa-label">
            OFFICIAL PLAYER
          </span>

          <h1>{player.name}</h1>

          <p className="player-profile-club">
            🛡️ {club ? club.name : "Sans club"}
          </p>

          <div className="player-profile-divider"></div>

          <div className="player-info-grid">

            <div>
              <span>ÂGE</span>
              <strong>{player.age} ans</strong>
            </div>

            <div>
              <span>NUMÉRO</span>
              <strong>#{player.number}</strong>
            </div>

            <div>
              <span>POSITION</span>
              <strong>{player.position}</strong>
            </div>

            <div>
              <span>PAYS</span>
              <strong>{player.country || "-"}</strong>
            </div>

          </div>

          <Link
            to={`/players/${player.id}/edit`}
            className="player-edit-profile-btn"
          >
            Modifier le joueur →
          </Link>

        </div>

      </div>


      {/* PLAYER STATISTICS */}
      <section className="player-statistics">

        <div className="player-section-title">
          <span className="fifa-label">PERFORMANCE</span>
          <h2>Statistiques du joueur</h2>
        </div>

        <div className="player-statistics-grid">

          <div className="player-stat-box">
            <span>⚽</span>
            <strong>{goals}</strong>
            <p>Buts marqués</p>
          </div>

          <div className="player-stat-box">
            <span>🏟️</span>
            <strong>{played}</strong>
            <p>Matchs joués</p>
          </div>

          <div className="player-stat-box">
            <span>🎽</span>
            <strong>#{player.number}</strong>
            <p>Numéro du joueur</p>
          </div>

          <div className="player-stat-box">
            <span>🌍</span>
            <strong>{player.country || "-"}</strong>
            <p>Pays d'origine</p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default PlayerDetailPage;
