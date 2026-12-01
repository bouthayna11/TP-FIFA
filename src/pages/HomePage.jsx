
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
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">

        <div className="home-hero-content">

          <span className="home-label">
            EA SPORTS FC • MANAGER HUB
          </span>

          <h1>
            THE WORLD OF <span>FOOTBALL</span>
          </h1>

          <p>
            Gérez vos compétitions, découvrez les clubs,
            suivez les joueurs et préparez les prochains matchs.
          </p>

          <div className="home-hero-buttons">
            <Link to="/matchs" className="home-main-btn">
              Découvrir les matchs
            </Link>

            <Link to="/leagues" className="home-secondary-btn">
              Explorer les championnats
            </Link>
          </div>

        </div>

        <div className="home-hero-decoration">
          <span>FC</span>
          <div className="home-ball">⚽</div>
        </div>

      </section>


      {/* STATISTICS */}
      <section className="home-stats-section">

        <div className="home-section-heading">
          <div>
            <span className="home-label">VOTRE UNIVERS</span>
            <h2>Vue générale</h2>
          </div>

          <span className="home-live">
            <span></span> DASHBOARD
          </span>
        </div>

        <div className="home-stats">

          <div className="home-stat-card">
            <div className="home-stat-top">
              <span>CHAMPIONNATS</span>
              <span className="home-stat-icon">🏆</span>
            </div>
            <strong>{leagues.length}</strong>
            <p>Compétitions disponibles</p>
          </div>

          <div className="home-stat-card">
            <div className="home-stat-top">
              <span>CLUBS</span>
              <span className="home-stat-icon">🛡️</span>
            </div>
            <strong>{clubs.length}</strong>
            <p>Clubs enregistrés</p>
          </div>

          <div className="home-stat-card">
            <div className="home-stat-top">
              <span>JOUEURS</span>
              <span className="home-stat-icon">👤</span>
            </div>
            <strong>{players.length}</strong>
            <p>Joueurs enregistrés</p>
          </div>

          <div className="home-stat-card home-stat-highlight">
            <div className="home-stat-top">
              <span>PROCHAINS MATCHS</span>
              <span className="home-stat-icon">⚽</span>
            </div>
            <strong>{upcoming.length}</strong>
            <p>Rencontres à venir</p>
          </div>

        </div>

      </section>


      {/* UPCOMING MATCHES */}
      <section className="home-matches-section">

        <div className="home-section-heading">
          <div>
            <span className="home-label">CALENDRIER</span>
            <h2>Prochains matchs</h2>
            <p>Les prochaines rencontres à ne pas manquer.</p>
          </div>

          <Link to="/matchs" className="home-view-all">
            Tous les matchs →
          </Link>
        </div>


        {upcoming.length === 0 ? (

          <div className="home-empty">
            <span>⚽</span>
            <h3>Aucun match prévu</h3>
            <p>Les prochaines rencontres apparaîtront ici.</p>
          </div>

        ) : (

          <div className="home-matches-grid">

            {upcoming.slice(0, 5).map(match => {

              const homeClub = clubs.find(club =>
                club.id == match.homeClubId
              );

              const awayClub = clubs.find(club =>
                club.id == match.awayClubId
              );

              return (
                <div className="home-match-card" key={match.id}>

                  <div className="home-match-header">
                    <span className="home-match-status">
                      ● À VENIR
                    </span>
                    <span className="home-match-id">
                      MATCH #{match.id}
                    </span>
                  </div>

                  <div className="home-match-teams">

                    <div className="home-team">
                      <div className="home-team-logo">
                        🛡️
                      </div>
                      <h3>
                        {homeClub ? homeClub.name : "?"}
                      </h3>
                      <span>DOMICILE</span>
                    </div>

                    <div className="home-vs">
                      <span>VS</span>
                    </div>

                    <div className="home-team">
                      <div className="home-team-logo">
                        🛡️
                      </div>
                      <h3>
                        {awayClub ? awayClub.name : "?"}
                      </h3>
                      <span>EXTÉRIEUR</span>
                    </div>

                  </div>

                  <div className="home-match-footer">
                    <span>
                      📅 {match.date.replace("T", " ")}
                    </span>
                  </div>

                  {isAuthenticated && (
                    <div className="home-match-actions">
                      <Link
                        to={`/matchs/${match.id}`}
                        className="home-details-btn"
                      >
                        Voir le détail →
                      </Link>
                    </div>
                  )}

                </div>
              );

            })}

          </div>

        )}

      </section>

    </div>
  );
}
