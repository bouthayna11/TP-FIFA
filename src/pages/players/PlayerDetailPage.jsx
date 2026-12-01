
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

function PlayerDetailPage() {

  const { id } = useParams();

  const player = useSelector(state =>
    state.players.players.find(p => p.id == id)
  );

  const clubs = useSelector(state => state.clubs.clubs);
  const matchs = useSelector(state => state.matches.matchs);

  if (!player) {
    return (
      <div className="container">
        <p>Joueur introuvable.</p>
        <Link to="/players">Retour aux joueurs</Link>
      </div>
    );
  }

  const club = clubs.find(c =>
    c.id == player.clubId
  );

  const played = matchs.filter(match =>
    match.status === "Terminé" &&
    (match.homeClubId == player.clubId ||
     match.awayClubId == player.clubId)
  ).length;

  const goals = matchs.reduce((sum, match) => {
    const scorers = match.scorers || [];

    return sum + scorers.filter(id =>
      id == player.id
    ).length;

  }, 0);

  return (
    <div className="container">

      <Link to="/players">Retour aux joueurs</Link>

      <div className="card">

        {player.photo && (
          <img src={player.photo} alt={player.name} width="120" />
        )}

        <h2>{player.name}</h2>

        <p><strong>Pays d'origine :</strong> {player.country || "-"}</p>

        <p><strong>Club :</strong> {club ? club.name : "-"}</p>

        <p><strong>Position :</strong> {player.position}</p>

        <p><strong>Numéro :</strong> {player.number}</p>

        <h3>Statistiques</h3>

        <p>Matchs joués : {played}</p>

        <p>Buts : {goals}</p>

      </div>

    </div>
  );
}

export default PlayerDetailPage;
