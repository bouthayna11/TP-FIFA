
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { updateClub } from "../../redux/actions/clubActions";

function EditClubForm({ club, leagues }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState(club.name || "");
  const [abbreviation, setAbbreviation] = useState(club.abbreviation || "");
  const [country, setCountry] = useState(club.country || "");
  const [city, setCity] = useState(club.city || "");
  const [logo, setLogo] = useState(club.logo || "");
  const [leagueId, setLeagueId] = useState(club.leagueId || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedClub = {
      ...club,
      name: name,
      abbreviation: abbreviation,
      country: country,
      city: city,
      logo: logo,
      leagueId: Number(leagueId)
    };

    dispatch(updateClub(updatedClub));
    navigate("/clubs");
  };

  return (
    <div className="fifa-form-page">
      <div className="fifa-form-hero">
        <span className="fifa-label">CLUB CENTER</span>
        <h1>Modifier le club</h1>
        <p>Mettez à jour les informations de votre club.</p>
      </div>

      <div className="fifa-form-card">
        <div className="fifa-form-heading">
          <span>🏟️</span>
          <div>
            <h2>Informations du club</h2>
            <p>Modifiez les détails ci-dessous.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="fifa-player-form">
          <div className="fifa-form-group">
            <label>Nom du club</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>

          <div className="fifa-form-group">
            <label>Abréviation</label>
            <input
              type="text"
              value={abbreviation}
              onChange={e => setAbbreviation(e.target.value)}
              required
            />
          </div>

          <div className="fifa-form-row">
            <div className="fifa-form-group">
              <label>Pays</label>
              <input
                type="text"
                value={country}
                onChange={e => setCountry(e.target.value)}
                required
              />
            </div>

            <div className="fifa-form-group">
              <label>Ville</label>
              <input
                type="text"
                value={city}
                onChange={e => setCity(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="fifa-form-group">
            <label>Logo (URL)</label>
            <input
              type="text"
              value={logo}
              onChange={e => setLogo(e.target.value)}
            />
          </div>

          <div className="fifa-form-group">
            <label>Championnat</label>
            <select
              value={leagueId}
              onChange={e => setLeagueId(e.target.value)}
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

          <div className="fifa-form-actions">
            <button type="submit" className="fifa-submit-btn">
              Enregistrer les modifications
            </button>

            <Link to="/clubs" className="fifa-cancel-btn">
              Annuler
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

function EditClubPage() {
  const { id } = useParams();

  const club = useSelector(state =>
    state.clubs.clubs.find(c => c.id == id)
  );

  const leagues = useSelector(state => state.leagues.leagues);

  if (!club) {
    return (
      <div className="fifa-empty-page">
        <h2>Club introuvable</h2>
        <Link to="/clubs" className="fifa-cancel-btn">
          Retour aux clubs
        </Link>
      </div>
    );
  }

  return <EditClubForm club={club} leagues={leagues} />;
}

export default EditClubPage;
