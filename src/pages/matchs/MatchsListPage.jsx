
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
    <div className="match-list-page">
      <div className="match-list-hero">
        <div>
          <span className="fifa-label">MATCH CENTER</span>
          <h1>Calendrier des matchs</h1>
          <p>Retrouvez toutes les rencontres et leurs résultats.</p>
        </div>

        <div className="match-total">
          <strong>{matchs.length}</strong>
          <span>MATCHS</span>
        </div>
      </div>

      <div className="match-list-toolbar">
        <div>
          <h2>Toutes les rencontres</h2>
          <p>{filteredMatchs.length} match(s) trouvé(s)</p>
        </div>

        <Link to="/addMatch" className="fifa-add-btn">
          + Ajouter un match
        </Link>
      </div>

      <div className="match-filters">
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

      {filteredMatchs.length === 0 ? (
        <div className="match-empty">
          <span>⚽</span>
          <h3>Aucun match trouvé</h3>
          <p>Essayez de modifier votre recherche ou vos filtres.</p>
        </div>
      ) : (
        <div className="match-list-grid">
          {filteredMatchs.map(match => {
            const home = clubs.find(club => club.id == match.homeClubId);
            const away = clubs.find(club => club.id == match.awayClubId);

            return (
              <div className="match-list-card" key={match.id}>
                <div className="match-list-card-top">
                  <span className={`match-status-pill ${
                    match.status === "Terminé" ? "is-finished" :
                    match.status === "En cours" ? "is-live" : ""
                  }`}>
                    {match.status}
                  </span>
                  <small>#{match.id}</small>
                </div>

                <div className="match-list-teams">
                  <div className="match-list-team">
                    <span>🏟️</span>
                    <strong>{home?.name}</strong>
                  </div>

                  <div className="match-list-result">
                    {match.status === "Terminé" ? (
                      <strong>{match.homeScore} - {match.awayScore}</strong>
                    ) : (
                      <span>VS</span>
                    )}
                  </div>

                  <div className="match-list-team">
                    <span>🏟️</span>
                    <strong>{away?.name}</strong>
                  </div>
                </div>

                <div className="match-list-card-bottom">
                  <span>📅 {match.date.replace("T", " ")}</span>
                  <div className="match-list-actions">
                    <Link to={`/matchs/${match.id}`} className="match-detail-btn">
                      Détail
                    </Link>
                    <Link to={`/matchs/${match.id}/edit`} className="match-edit-small-btn">
                      Modifier
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MatchsListPage;
