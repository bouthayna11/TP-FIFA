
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
    <div className="fifa-form-page">
      <div className="fifa-form-hero">
        <span className="fifa-label">MATCH CENTER</span>
        <h1>Créer un match</h1>
        <p>Programmez une nouvelle rencontre.</p>
      </div>

      <div className="fifa-form-card">
        <div className="fifa-form-heading">
          <span>⚽</span>
          <div>
            <h2>Nouveau match</h2>
            <p>Remplissez les informations de la rencontre.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="fifa-player-form">
          <div className="fifa-form-group">
            <label>Championnat</label>
            <select
              value={leagueId}
              onChange={e => {
                setLeagueId(e.target.value);
                setHomeClubId("");
                setAwayClubId("");
              }}
              required
            >
              <option value="">Choisir un championnat</option>
              {leagues.map(league => (
                <option key={league.id} value={league.id}>
                  {league.name}
                </option>
              ))}
            </select>
          </div>

          <div className="fifa-form-row">
            <div className="fifa-form-group">
              <label>Club domicile</label>
              <select
                value={homeClubId}
                onChange={e => setHomeClubId(e.target.value)}
                required
              >
                <option value="">Choisir un club</option>
                {leagueClubs.map(club => (
                  <option key={club.id} value={club.id}>
                    {club.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="fifa-form-group">
              <label>Club extérieur</label>
              <select
                value={awayClubId}
                onChange={e => setAwayClubId(e.target.value)}
                required
              >
                <option value="">Choisir un club</option>
                {leagueClubs.map(club => (
                  <option key={club.id} value={club.id}>
                    {club.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="fifa-form-group">
            <label>Date et heure du match</label>
            <input
              type="datetime-local"
              value={date}
              onChange={e => setDate(e.target.value)}
              required
            />
          </div>

          <div className="fifa-form-actions">
            <button type="submit" className="fifa-submit-btn">
              Créer le match
            </button>
            <Link to="/matchs" className="fifa-cancel-btn">
              Annuler
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddMatchPage;
