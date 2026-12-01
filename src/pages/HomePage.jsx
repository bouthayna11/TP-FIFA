
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function HomePage() {

  const leagues = useSelector(state => state.leagues.leagues);
  const clubs = useSelector(state => state.clubs.clubs);
  const players = useSelector(state => state.players.players);
  const matchs = useSelector(state => state.matches.matchs);
  const isAuthenticated = useSelector(
    state => state.auth.isAuthenticated
  );

  const upcoming = [...matchs]
    .filter(match => match.status === "À venir")
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="container">

      <div className="hero">
        <h1>Bienvenue sur FIFA Dashboard</h1>
        <p>
          Gérez les championnats, les clubs, les joueurs et les matchs.
        </p>
      </div>

      <h2>Vue générale</h2>

      <div className="dashboard">

        <div className="stat">
          <span>🏆 Championnats</span>
          <b>{leagues.length}</b>
        </div>

        <div className="stat">
          <span>⚽ Clubs</span>
          <b>{clubs.length}</b>
        </div>

        <div className="stat">
          <span>👤 Joueurs</span>
          <b>{players.length}</b>
        </div>

        <div className="stat">
          <span>📅 Matchs à venir</span>
          <b>{upcoming.length}</b>
        </div>

      </div>

      <div className="page-header">
        <div>
          <h2>Prochains matchs</h2>
          <p>Découvrez les rencontres à venir.</p>
        </div>

        <Link to="/matchs" className="btn btn-primary">
          Tous les matchs
        </Link>
      </div>

      {upcoming.length === 0 ? (

        <div className="card">
          <p>Aucun match à venir pour le moment.</p>
        </div>

      ) : (

        <div className="cards-container">

          {upcoming.slice(0, 5).map(match => {

            const homeClub = clubs.find(club =>
              club.id == match.homeClubId
            );

            const awayClub = clubs.find(club =>
              club.id == match.awayClubId
            );

            return (
              <div className="card" key={match.id}>

                <span className="badge">À venir</span>

                <h3>
                  {homeClub ? homeClub.name : "?"}
                </h3>

                <p className="match-vs">VS</p>

                <h3>
                  {awayClub ? awayClub.name : "?"}
                </h3>

                <div className="meta">
                  <p>📅 {match.date.replace("T", " ")}</p>
                </div>

                {isAuthenticated && (
                  <div className="actions">
                    <Link
                      to={`/matchs/${match.id}`}
                      className="btn btn-primary"
                    >
                      Voir le détail
                    </Link>
                  </div>
                )}

              </div>
            );

          })}

        </div>

      )}

    </div>
  );
}
