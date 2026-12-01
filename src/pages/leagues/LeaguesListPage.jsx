
import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function LeaguesListPage() {
  const leagues = useSelector(state => state.leagues.leagues);

  const [country, setCountry] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const filteredLeagues = [...leagues]
    .filter(league => {
      return country === "" || league.country === country;
    })
    .sort((a, b) => {
      if (sortOrder === "asc") {
        return a.name.localeCompare(b.name);
      } else {
        return b.name.localeCompare(a.name);
      }
    });

  return (
    <div className="league-list-page">
      <div className="league-list-hero">
        <div>
          <span className="fifa-label">COMPETITION CENTER</span>
          <h1>Championnats</h1>
          <p>Découvrez et gérez toutes vos compétitions.</p>
        </div>

        <div className="league-total">
          <strong>{leagues.length}</strong>
          <span>LEAGUES</span>
        </div>
      </div>

      <div className="league-list-toolbar">
        <div>
          <h2>Tous les championnats</h2>
          <p>{filteredLeagues.length} compétition(s) affichée(s)</p>
        </div>

        <Link to="/addLeague" className="fifa-add-btn">
          + Ajouter un championnat
        </Link>
      </div>

      <div className="league-filters">
        <select
          value={country}
          onChange={e => setCountry(e.target.value)}
        >
          <option value="">Tous les pays</option>

          {[...new Set(leagues.map(league => league.country))].map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={e => setSortOrder(e.target.value)}
        >
          <option value="asc">A - Z</option>
          <option value="desc">Z - A</option>
        </select>
      </div>

      {filteredLeagues.length === 0 ? (
        <div className="league-empty">
          <span>🏆</span>
          <h3>Aucun championnat trouvé</h3>
          <p>Essayez de modifier le filtre par pays.</p>
        </div>
      ) : (
        <div className="league-grid">
          {filteredLeagues.map(league => (
            <div className="league-card" key={league.id}>
              <div className="league-card-top">
                <span className={`league-status ${
                  league.status === "active" ? "active" : "suspended"
                }`}>
                  {league.status === "active" ? "Actif" : "Suspendu"}
                </span>
                <small>#{league.id}</small>
              </div>

              <div className="league-card-logo">
                {league.logo ? (
                  <img src={league.logo} alt={league.name} />
                ) : (
                  <span>🏆</span>
                )}
              </div>

              <div className="league-card-info">
                <h3>{league.name}</h3>
                <p>🌍 {league.country}</p>
                <span>
                  {typeof league.season === "object" && league.season !== null
                    ? league.season.display_name
                    : league.season}
                </span>
              </div>

              <div className="league-card-actions">
                <Link
                  to={`/leagues/${league.id}`}
                  className="league-detail-btn"
                >
                  Détail
                </Link>

                <Link
                  to={`/leagues/${league.id}/edit`}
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
  );
}

export default LeaguesListPage;
