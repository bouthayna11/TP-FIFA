
import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function MatchsListPage() {

  const matchs = useSelector(state => state.matches.matchs);
  const clubs = useSelector(state => state.clubs.clubs);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const filteredMatchs = matchs
    .filter(match => {
      const home = clubs.find(club => club.id == match.homeClubId);
      const away = clubs.find(club => club.id == match.awayClubId);

      return (
        home?.name.toLowerCase().includes(search.toLowerCase()) ||
        away?.name.toLowerCase().includes(search.toLowerCase())
      );
    })

    .filter(match => {
      return status === "" || match.status === status;
    })

    .sort((a, b) => {
      if (sortOrder === "asc") {
        return a.date.localeCompare(b.date);
      } else {
        return b.date.localeCompare(a.date);
      }
    });

  return (
    <div className="container">

      <h2>Liste des matchs ({matchs.length})</h2>

      <Link to="/addMatch" className="btn btn-primary">
        Ajouter un match
      </Link>

      <div className="filters">

        <input
          type="text"
          placeholder="Rechercher un club..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
        >
          <option value="">Tous les statuts</option>
          <option value="À venir">À venir</option>
          <option value="En cours">En cours</option>
          <option value="Terminé">Terminé</option>
        </select>

        <select
          value={sortOrder}
          onChange={e => setSortOrder(e.target.value)}
        >
          <option value="asc">Ancien → Récent</option>
          <option value="desc">Récent → Ancien</option>
        </select>

      </div>

      <div className="cards-container">

        {filteredMatchs.map(match => {

          const home = clubs.find(club => club.id == match.homeClubId);
          const away = clubs.find(club => club.id == match.awayClubId);

          return (
            <div className="card" key={match.id}>

              <h3>{home?.name} vs {away?.name}</h3>

              <p>Status: {match.status}</p>

              {match.status === "Terminé" && (
                <p>
                  Score: {match.homeScore} - {match.awayScore}
                </p>
              )}

              <div className="actions">

                <Link to={`/matchs/${match.id}`} className="btn btn-primary">
                  Détail
                </Link>

                <Link to={`/matchs/${match.id}/edit`} className="btn btn-warning">
                  Modifier
                </Link>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default MatchsListPage;
