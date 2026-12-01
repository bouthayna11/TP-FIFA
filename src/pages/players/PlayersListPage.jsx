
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
    <div className="players-page">


      <div className="players-hero">

        <div>
          <span className="fifa-label">EA SPORTS FC</span>
          <h1>PLAYER <span>DATABASE</span></h1>
          <p>
            Découvrez et gérez tous les joueurs de vos clubs.
          </p>
        </div>

        <div className="players-hero-number">
          <strong>{players.length}</strong>
          <span>JOUEURS</span>
        </div>

      </div>


      <div className="players-heading">

        <div>
          <span className="fifa-label">VOTRE ÉQUIPE</span>
          <h2>Liste des joueurs</h2>
        </div>

        <Link to="/addplayer" className="fifa-add-btn">
          + Ajouter un joueur
        </Link>

      </div>



      <div className="players-filters">

        <div className="players-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Rechercher un joueur..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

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



      <div className="players-results">
        <span>RÉSULTATS</span>
        <strong>{filteredPlayers.length} joueurs</strong>
      </div>



      <div className="fifa-players-grid">

        {filteredPlayers.map(player => (

          <div className="fifa-player-card" key={player.id}>

            <div className="fifa-player-top">

              <span className="fifa-player-position">
                {player.position}
              </span>

              <span className="fifa-player-number">
                #{player.number}
              </span>

            </div>

            <div className="fifa-player-photo">

              {player.photo ? (
                <img
                  src={player.photo}
                  alt={player.name}
                />
              ) : (
                <div className="fifa-player-placeholder">
                  👤
                </div>
              )}

            </div>

            <div className="fifa-player-info">

              <h3>{player.name}</h3>

              <div className="fifa-player-details">
                <span>{player.country || "Pays inconnu"}</span>
                <span>{player.age} ans</span>
              </div>

              <div className="fifa-player-divider"></div>

              <div className="fifa-player-club">
                {clubs.find(club => club.id == player.clubId)?.name || "Sans club"}
              </div>

              <div className="fifa-player-actions">

                <Link
                  to={`/players/${player.id}`}
                  className="fifa-detail-btn"
                >
                  Détail
                </Link>

                <Link
                  to={`/players/${player.id}/edit`}
                  className="fifa-edit-btn"
                >
                  Modifier
                </Link>

              </div>

            </div>

          </div>

        ))}

      </div>


      {filteredPlayers.length === 0 && (
        <div className="players-empty">
          <span>⚽</span>
          <h3>Aucun joueur trouvé</h3>
          <p>Essayez de modifier votre recherche ou vos filtres.</p>
        </div>
      )}

    </div>
  );
}

export default PlayersListPage;
