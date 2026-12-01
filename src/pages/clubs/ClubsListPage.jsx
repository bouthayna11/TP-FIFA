
import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function ClubsListPage() {
  const clubs = useSelector(state => state.clubs.clubs);
  const leagues = useSelector(state => state.leagues.leagues);
  const players = useSelector(state => state.players.players);

  const [selectedLeague, setSelectedLeague] = useState("");
  const [minPlayers, setMinPlayers] = useState(0);
  const [sortOrder, setSortOrder] = useState("asc");

  const clubsByLeague = clubs.filter(club => {
    if (selectedLeague === "") {
      return true;
    }

    return club.leagueId == selectedLeague;
  });

  const clubsByPlayers = clubsByLeague.filter(club => {
    const numberOfPlayers = players.filter(player => {
      return player.clubId == club.id;
    }).length;

    return numberOfPlayers >= minPlayers;
  });

  const sortedClubs = [...clubsByPlayers].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.name.localeCompare(b.name);
    } else {
      return b.name.localeCompare(a.name);
    }
  });

  return (
    <div className="club-list-page">
      <div className="club-list-hero">
        <div>
          <span className="fifa-label">CLUB CENTER</span>
          <h1>Clubs</h1>
          <p>Découvrez et gérez les équipes de vos championnats.</p>
        </div>

        <div className="club-total">
          <strong>{clubs.length}</strong>
          <span>CLUBS</span>
        </div>
      </div>

      <div className="club-list-toolbar">
        <div>
          <h2>Tous les clubs</h2>
          <p>{sortedClubs.length} club(s) affiché(s)</p>
        </div>

        <Link to="/addclub" className="fifa-add-btn">
          + Ajouter un club
        </Link>
      </div>

      <div className="club-filters">
        <select
          value={selectedLeague}
          onChange={e => setSelectedLeague(e.target.value)}
        >
          <option value="">Tous les championnats</option>

          {leagues.map(league => (
            <option key={league.id} value={league.id}>
              {league.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          min="0"
          placeholder="Nombre minimum de joueurs"
          value={minPlayers}
          onChange={e => setMinPlayers(Number(e.target.value))}
        />

        <select
          value={sortOrder}
          onChange={e => setSortOrder(e.target.value)}
        >
          <option value="asc">A - Z</option>
          <option value="desc">Z - A</option>
        </select>
      </div>

      {sortedClubs.length === 0 ? (
        <div className="club-empty">
          <span>🏟️</span>
          <h3>Aucun club trouvé</h3>
          <p>Essayez de modifier les filtres.</p>
        </div>
      ) : (
        <div className="club-grid">
          {sortedClubs.map(club => (
            <div className="club-card" key={club.id}>
              <div className="club-card-top">
                <span>{club.abbreviation}</span>
                <small>#{club.id}</small>
              </div>

              <div className="club-card-logo">
                {club.logo ? (
                  <img src={club.logo} alt={club.name} />
                ) : (
                  <span>🏟️</span>
                )}
              </div>

              <div className="club-card-info">
                <h3>{club.name}</h3>
                <p>🌍 {club.country}</p>
                <span>📍 {club.city}</span>
              </div>

              <div className="club-card-players">
                <span>👤</span>
                <strong>
                  {players.filter(player =>
                    player.clubId == club.id
                  ).length}
                </strong>
                <small>Joueurs</small>
              </div>

              <div className="club-card-actions">
                <Link
                  to={`/clubs/${club.id}`}
                  className="league-detail-btn"
                >
                  Détail
                </Link>

                <Link
                  to={`/clubs/${club.id}/edit`}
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

export default ClubsListPage;
