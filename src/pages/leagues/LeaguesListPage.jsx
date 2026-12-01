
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
    <div className="container">

      <h2>Liste des championnats ({leagues.length})</h2>

      <Link to="/addLeague" className="btn btn-primary">
        Ajouter un championnat
      </Link>

      <div className="filters">

        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        >
          <option value="">Tous les pays</option>

          {[...new Set(leagues.map(league => league.country))].map(c => (
            <option key={c} value={c}>{c}</option>
          ))}

        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="asc">A - Z</option>
          <option value="desc">Z - A</option>
        </select>

      </div>

      <div className="cards-container">

        {filteredLeagues.map(league => (

          <div className="card" key={league.id}>

            {league.logo && (
              <img src={league.logo} alt={league.name} width="80" />
            )}

            <h3>{league.name}</h3>

            <p>{league.country}</p>

            <p>
              {typeof league.season === "object"
                ? league.season.display_name
                : league.season}
            </p>

            <div className="actions">

              <Link to={`/leagues/${league.id}`} className="btn btn-primary">
                Détail
              </Link>

              <Link to={`/leagues/${league.id}/edit`} className="btn btn-warning">
                Modifier
              </Link>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default LeaguesListPage;
