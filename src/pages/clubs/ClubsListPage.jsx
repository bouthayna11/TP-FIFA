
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
    <div className="container">

      <h2>Liste des clubs ({clubs.length})</h2>

      <Link to="/addclub" className="btn btn-primary">
        Ajouter un club
      </Link>

      <div className="filters">

        <select
          value={selectedLeague}
          onChange={(e) => setSelectedLeague(e.target.value)}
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
          placeholder="Min joueurs"
          value={minPlayers}
          onChange={(e) => setMinPlayers(Number(e.target.value))}
        />

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="asc">A - Z</option>
          <option value="desc">Z - A</option>
        </select>

      </div>

      <div className="cards-container">

        {sortedClubs.map(club => (

          <div className="card" key={club.id}>

            {club.logo && (
              <img
                src={club.logo}
                alt={club.name}
                width="80"
              />
            )}

            <h3>{club.name}</h3>

            <p>
              {players.filter(player =>
                player.clubId == club.id
              ).length} joueur(s)
            </p>

            <div className="actions">

              <Link to={`/clubs/${club.id}`} className="btn btn-primary">
                Détail
              </Link>

              <Link to={`/clubs/${club.id}/edit`} className="btn btn-warning">
                Modifier
              </Link>

            </div>

          </div>

        ))}

      </div>

      {sortedClubs.length === 0 && (
        <p>Aucun club trouvé.</p>
      )}

    </div>
  );
}

export default ClubsListPage;
