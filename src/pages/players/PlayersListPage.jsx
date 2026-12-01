
import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function PlayersListPage() {

  const players = useSelector(state => state.players.players);
  const clubs = useSelector(state => state.clubs.clubs);

  const [search, setSearch] = useState("");
  const [clubId, setClubId] = useState("");
  const [sort, setSort] = useState("name");

  const filteredPlayers = [...players]
    .filter(player =>
      player.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter(player =>
      clubId === "" || player.clubId == clubId
    )
    .sort((a, b) => {

      if (sort === "number") {
        return (a.number || 0) - (b.number || 0);
      }

      if (sort === "age") {
        return a.age - b.age;
      }

      return a.name.localeCompare(b.name);

    });

  return (
    <div className="container">

      <h2>Liste des joueurs ({players.length})</h2>

      <Link to="/addplayer" className="btn btn-primary">
        Ajouter un joueur
      </Link>

      <div className="filters">

        <input
          type="text"
          placeholder="Rechercher..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={clubId}
          onChange={(e) => setClubId(e.target.value)}
        >
          <option value="">Tous les clubs</option>

          {clubs.map(club => (
            <option key={club.id} value={club.id}>
              {club.name}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="name">Ordre : nom</option>
          <option value="number">Ordre : numéro</option>
          <option value="age">Ordre : âge</option>
        </select>

      </div>

      <div className="cards-container">

        {filteredPlayers.map(player => (

          <div className="card" key={player.id}>

            {player.photo && (
              <img
                src={player.photo}
                alt={player.name}
                width="80"
              />
            )}

            <h3>{player.name}</h3>

            <p>Numéro : {player.number}</p>

            <p>Âge : {player.age}</p>

            <div className="actions">

              <Link
                to={`/players/${player.id}`}
                className="btn btn-primary"
              >
                Détail
              </Link>

              <Link
                to={`/players/${player.id}/edit`}
                className="btn btn-warning"
              >
                Modifier
              </Link>

            </div>

          </div>

        ))}

      </div>

      {filteredPlayers.length === 0 && (
        <p>Aucun joueur trouvé.</p>
      )}

    </div>
  );
}

export default PlayersListPage;
