
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { updateMatch } from "../../redux/actions/matchActions";

function EditMatchPage() {

  const { id } = useParams();

  const m = useSelector(state =>
    state.matches.matchs.find(match => Number(match.id) === Number(id))
  );

  const leagues = useSelector(state => state.leagues.leagues);
  const clubs = useSelector(state => state.clubs.clubs);
  const players = useSelector(state => state.players.players);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!m) {
    return (
      <div className="container">
        <p>Match introuvable.</p>
        <Link to="/matchs" className="btn btn-secondary">
          Retour aux matchs
        </Link>
      </div>
    );
  }

  const [leagueId, setLeagueId] = useState(m.leagueId);
  const [homeClubId, setHomeClubId] = useState(m.homeClubId);
  const [awayClubId, setAwayClubId] = useState(m.awayClubId);
  const [date, setDate] = useState(
    m.date.length === 10 ? `${m.date}T00:00` : m.date
  );
  const [status, setStatus] = useState(m.status);
  const [homeScore, setHomeScore] = useState(m.homeScore ?? "");
  const [awayScore, setAwayScore] = useState(m.awayScore ?? "");
  const [duration, setDuration] = useState(m.duration || 0);
  const [scorers, setScorers] = useState(m.scorers || []);

  const leagueClubs = clubs.filter(club => {
    return club.leagueId == leagueId;
  });

  const matchPlayers = players.filter(player => {
    return player.clubId == homeClubId ||
      player.clubId == awayClubId;
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (homeClubId == awayClubId) {
      alert("Choose two different clubs");
      return;
    }

    const data = {
      id: m.id,
      leagueId: Number(leagueId),
      homeClubId: Number(homeClubId),
      awayClubId: Number(awayClubId),
      date: date,
      status: status,
      homeScore: homeScore === "" ? null : Number(homeScore),
      awayScore: awayScore === "" ? null : Number(awayScore),
      duration: Number(duration),
      scorers: scorers
    };

    dispatch(updateMatch(data));
    navigate("/matchs");
  };

  return (
    <div className="container">

      <h2>Modifier un match</h2>

      <form onSubmit={handleSubmit} className="form-container">

        <div className="form-group">
          <label>League</label>
          <select
            value={leagueId}
            onChange={e => {
              setLeagueId(e.target.value);
              setHomeClubId("");
              setAwayClubId("");
              setScorers([]);
            }}
            required
          >
            {leagues.map(league => (
              <option key={league.id} value={league.id}>
                {league.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Home Club</label>
          <select
            value={homeClubId}
            onChange={e => {
              setHomeClubId(e.target.value);
              setScorers([]);
            }}
            required
          >
            {leagueClubs.map(club => (
              <option key={club.id} value={club.id}>
                {club.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Away Club</label>
          <select
            value={awayClubId}
            onChange={e => {
              setAwayClubId(e.target.value);
              setScorers([]);
            }}
            required
          >
            {leagueClubs.map(club => (
              <option key={club.id} value={club.id}>
                {club.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Date</label>
          <input
            type="datetime-local"
            value={date}
            onChange={e => setDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select
            value={status}
            onChange={e => setStatus(e.target.value)}
          >
            <option>À venir</option>
            <option>En cours</option>
            <option>Terminé</option>
          </select>
        </div>

        <div className="form-group">
          <label>Home Score</label>
          <input
            type="number"
            min="0"
            value={homeScore}
            onChange={e => setHomeScore(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Away Score</label>
          <input
            type="number"
            min="0"
            value={awayScore}
            onChange={e => setAwayScore(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Duration</label>
          <input
            type="number"
            min="0"
            value={duration}
            onChange={e => setDuration(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Scorers</label>
          <select
            multiple
            value={scorers.map(String)}
            onChange={e => {
              const ids = Array.from(e.target.selectedOptions).map(option =>
                Number(option.value)
              );

              setScorers(ids);
            }}
          >
            {matchPlayers.map(player => (
              <option key={player.id} value={player.id}>
                {player.name}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Modifier
        </button>

        <Link to="/matchs" className="btn btn-secondary">
          Retour aux matchs
        </Link>

      </form>
    </div>
  );
}

export default EditMatchPage;
