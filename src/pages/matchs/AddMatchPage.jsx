
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { addMatch } from "../../redux/actions/matchActions";

function AddMatchPage() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const leagues = useSelector(state => state.leagues.leagues);
  const clubs = useSelector(state => state.clubs.clubs);

  const [leagueId, setLeagueId] = useState("");
  const [homeClubId, setHomeClubId] = useState("");
  const [awayClubId, setAwayClubId] = useState("");
  const [date, setDate] = useState("");

  const leagueClubs = clubs.filter(club => {
    return club.leagueId == leagueId;
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (homeClubId === awayClubId) {
      alert("Choose two different clubs");
      return;
    }

    const data = {
      id: Date.now(),
      leagueId: Number(leagueId),
      homeClubId: Number(homeClubId),
      awayClubId: Number(awayClubId),
      date: date,
      status: "À venir",
      homeScore: null,
      awayScore: null,
      duration: 0,
      scorers: []
    };

    dispatch(addMatch(data));

    navigate("/matchs");
  };

  return (
    <div className="container">

      <h2>Ajouter un match</h2>

      <form onSubmit={handleSubmit} className="form-container">

        <div className="form-group">
          <label>League</label>
          <select
            value={leagueId}
            onChange={e => {
              setLeagueId(e.target.value);
              setHomeClubId("");
              setAwayClubId("");
            }}
            required
          >
            <option value="">Choose League</option>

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
            onChange={e => setHomeClubId(e.target.value)}
            required
          >
            <option value="">Choose Club</option>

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
            onChange={e => setAwayClubId(e.target.value)}
            required
          >
            <option value="">Choose Club</option>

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

        <button type="submit" className="btn btn-primary">
          Ajouter
        </button>

        <Link to="/matchs" className="btn btn-secondary">
          Retour aux matchs
        </Link>

      </form>

    </div>
  );
}

export default AddMatchPage;
