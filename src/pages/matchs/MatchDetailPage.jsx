import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

function MatchDetailPage() {

  const { id } = useParams();

  const m = useSelector(state =>
  state.matches.matchs.find(match => match.id == id)
);

const clubs = useSelector(state => state.clubs.clubs);
const leagues = useSelector(state => state.leagues.leagues);
const players = useSelector(state => state.players.players);

  if (!m) {
    return (
      <div className="container">
        <p>Match introuvable</p>
        <Link to="/matchs">Back to Matches</Link>
      </div>
    );
  }

  const home = clubs.find(club => club.id == m.homeClubId);
  const away = clubs.find(club => club.id == m.awayClubId);
  const league = leagues.find(l => l.id == m.leagueId);

  const scorers = players.filter(player =>
    m.scorers.includes(player.id)
  );

  return (
    <div className="container">

      <h2>Match Details</h2>

      <div className="card">

        <h3>{home?.name} vs {away?.name}</h3>

        <p><strong>League:</strong> {league?.name}</p>

        <p><strong>Country:</strong> {league?.country}</p>

        <p><strong>Date:</strong> {m.date}</p>

        <p><strong>Status:</strong> {m.status}</p>

        <p><strong>Duration:</strong> {m.duration} min</p>

        <h3>Score</h3>

        <p>{home?.name}: {m.homeScore ?? 0}</p>

        <p>{away?.name}: {m.awayScore ?? 0}</p>

        <h3>Scorers</h3>

        {scorers.map(player => (
          <p key={player.id}>{player.name}</p>
        ))}

      </div>

      <Link to="/matchs">Back to Matches</Link>

    </div>
  );
}

export default MatchDetailPage;
