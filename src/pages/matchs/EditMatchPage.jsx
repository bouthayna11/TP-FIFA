
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { updateMatch } from "../../redux/actions/matchActions";

function EditMatchForm({ m, leagues, clubs, players }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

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
    <div className="fifa-form-page">
      <div className="fifa-form-hero">
        <span className="fifa-label">MATCH CENTER</span>
        <h1>Modifier le match</h1>
        <p>Mettez à jour les informations de la rencontre.</p>
      </div>

      <div className="fifa-form-card">
        <div className="fifa-form-heading">
          <span>⚽</span>
          <div>
            <h2>Informations du match</h2>
            <p>Modifiez les détails ci-dessous.</p>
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

          <div className="fifa-form-row">
            <div className="fifa-form-group">
              <label>Club domicile</label>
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

            <div className="fifa-form-group">
              <label>Club extérieur</label>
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
          </div>

          <div className="fifa-form-group">
            <label>Date et heure</label>
            <input
              type="datetime-local"
              value={date}
              onChange={e => setDate(e.target.value)}
              required
            />
          </div>

          <div className="fifa-form-group">
            <label>Statut</label>
            <select
              value={status}
              onChange={e => setStatus(e.target.value)}
            >
              <option>À venir</option>
              <option>En cours</option>
              <option>Terminé</option>
            </select>
          </div>

          <div className="fifa-form-row">
            <div className="fifa-form-group">
              <label>Score domicile</label>
              <input
                type="number"
                min="0"
                value={homeScore}
                onChange={e => setHomeScore(e.target.value)}
              />
            </div>

            <div className="fifa-form-group">
              <label>Score extérieur</label>
              <input
                type="number"
                min="0"
                value={awayScore}
                onChange={e => setAwayScore(e.target.value)}
              />
            </div>
          </div>

          <div className="fifa-form-group">
            <label>Durée (minutes)</label>
            <input
              type="number"
              min="0"
              value={duration}
              onChange={e => setDuration(e.target.value)}
            />
          </div>

          <div className="fifa-form-group">
            <label>Buteurs</label>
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
            <small className="fifa-form-help">
              Maintenez Ctrl (ou Cmd sur Mac) pour sélectionner plusieurs joueurs.
            </small>
          </div>

          <div className="fifa-form-actions">
            <button type="submit" className="fifa-submit-btn">
              Enregistrer les modifications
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

function EditMatchPage() {
  const { id } = useParams();

  const m = useSelector(state =>
    state.matches.matchs.find(match => Number(match.id) === Number(id))
  );

  const leagues = useSelector(state => state.leagues.leagues);
  const clubs = useSelector(state => state.clubs.clubs);
  const players = useSelector(state => state.players.players);

  if (!m) {
    return (
      <div className="fifa-empty-page">
        <h2>Match introuvable</h2>
        <Link to="/matchs" className="fifa-cancel-btn">
          Retour aux matchs
        </Link>
      </div>
    );
  }

  return (
    <EditMatchForm
      m={m}
      leagues={leagues}
      clubs={clubs}
      players={players}
    />
  );
}

export default EditMatchPage;
