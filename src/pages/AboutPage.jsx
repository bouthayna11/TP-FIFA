
export default function About() {
  return (
    <div className="about-page">

      <div className="about-hero">
        <span className="fifa-label">EA SPORTS STYLE DASHBOARD</span>

        <h1>À propos de notre plateforme</h1>

        <p>
          Une solution moderne pour organiser et gérer
          l'univers du football.
        </p>
      </div>

      <div className="about-content">

        <div className="about-icon">
          ⚽
        </div>

        <span className="fifa-label">NOTRE APPLICATION</span>

        <h2>Gestion du football</h2>

        <p>
          Cette application permet à une fédération de football
          de gérer les championnats, les clubs, les joueurs et les
          matchs de la saison. Les données sont stockées dans le
          store Redux.
        </p>

        <div className="about-features">

          <div className="about-feature">
            <span>🏆</span>
            <h3>Championnats</h3>
            <p>Organiser les compétitions et les saisons.</p>
          </div>

          <div className="about-feature">
            <span>🏟️</span>
            <h3>Clubs</h3>
            <p>Gérer les clubs et leurs effectifs.</p>
          </div>

          <div className="about-feature">
            <span>👤</span>
            <h3>Joueurs</h3>
            <p>Consulter les informations des joueurs.</p>
          </div>

          <div className="about-feature">
            <span>⚽</span>
            <h3>Matchs</h3>
            <p>Suivre les rencontres et leurs résultats.</p>
          </div>

        </div>

        <div className="about-footer">
          POWERED BY REACT & REDUX
        </div>

      </div>
    </div>
  );
}
