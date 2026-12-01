
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

function LeagueDetailPage() {

  const { id } = useParams();

  const league = useSelector(state =>
    state.leagues.leagues.find(l => l.id == id)
  );

  const clubs = useSelector(state => state.clubs.clubs);
  const matchs = useSelector(state => state.matches.matchs);

  if (!league) {
    return (
      <div className="container">
        <p>Championnat introuvable.</p>
        <Link to="/leagues">Retour aux championnats</Link>
      </div>
    );
  }

  const clubCount = clubs.filter(club =>
    club.leagueId == league.id
  ).length;

  const matchCount = matchs.filter(match =>
    match.leagueId == league.id
  ).length;

  return (
    <div className="container">

      <Link to="/leagues">Retour aux championnats</Link>

      <div className="card">

        {league.logo && (
          <img src={league.logo} alt={league.name} width="100" />
        )}

        <h2>{league.name}</h2>

        <p>
          <strong>Pays :</strong> {league.country}
        </p>

        <p>
          {typeof league.season === "object" && league.season !== null
            ? league.season.display_name
            : league.season}
          ({league.year})
        </p>

        <p>
          <strong>Statut :</strong> {league.status}
        </p>

        <h3>Statistiques</h3>

        <p>
          <strong>Nombre de matchs :</strong> {matchCount}
        </p>

        <p>
          <strong>Nombre de clubs :</strong> {clubCount}
        </p>

      </div>

    </div>
  );
}

export default LeagueDetailPage;
