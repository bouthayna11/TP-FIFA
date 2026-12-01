import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

function ClubDetailPage() {

  const { id } = useParams();

  const club = useSelector(state =>
    state.clubs.clubs.find(c => c.id == id)
  );

  const leagues = useSelector(state => state.leagues.leagues);
  const players = useSelector(state => state.players.players);
  const matchs = useSelector(state => state.matches.matchs);

  if (!club) {
    return (
      <div className="container">
        <p>Club introuvable.</p>
        <Link to="/clubs" className="btn btn-secondary">
          Retour aux clubs
        </Link>
      </div>
    );
  }

  const league = leagues.find(l => l.id == club.leagueId);

  const squad = players.filter(player =>
    player.clubId == club.id
  );

  const played = matchs.filter(match =>
    match.status === "Terminé" &&
    (match.homeClubId == club.id || match.awayClubId == club.id)
  );

  const wins = played.filter(match =>
    (match.homeClubId == club.id && match.homeScore > match.awayScore) ||
    (match.awayClubId == club.id && match.awayScore > match.homeScore)
  ).length;

  return (
    <div className="container">

      <Link to="/clubs" className="btn btn-secondary">
        Retour aux clubs
      </Link>

      <div className="card">

        {club.logo && (
          <img src={club.logo} alt={club.name} width="100" />
        )}

        <h2>{club.name} ({club.abbreviation})</h2>

        <p>
          <strong>Championnat :</strong> {league ? league.name : "Non défini"}
        </p>

        <p><strong>Pays :</strong> {club.country}</p>

        <p><strong>Ville :</strong> {club.city}</p>

        <h3>Statistiques</h3>

        <div className="dashboard">

          <div className="stat">
            <h3>{squad.length}</h3>
            <p>Joueurs</p>
          </div>

          <div className="stat">
            <h3>{played.length}</h3>
            <p>Matchs joués</p>
          </div>

          <div className="stat">
            <h3>{wins}</h3>
            <p>Matchs gagnés</p>
          </div>

        </div>

      </div>

      <h3>Liste des joueurs ({squad.length})</h3>

      <div className="cards-container">

        {squad.map(player => (

          <div className="card" key={player.id}>

            {player.photo && (
              <img src={player.photo} alt={player.name} width="70" />
            )}

            <h4>{player.name}</h4>

            <p>Numéro : {player.number}</p>

            <div className="actions">

              <Link to={`/players/${player.id}`} className="btn btn-primary">
                Détail
              </Link>

              <Link to={`/players/${player.id}/edit`} className="btn btn-warning">
                Modifier
              </Link>

            </div>

          </div>

        ))}

      </div>

      {squad.length === 0 && (
        <p>Aucun joueur dans ce club.</p>
      )}

    </div>
  );
}

export default ClubDetailPage;
