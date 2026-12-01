
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { addClub } from "../../redux/actions/clubActions";

function AddClubPage() {
  const leagues = useSelector(state => state.leagues.leagues);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [abbreviation, setAbbreviation] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [logo, setLogo] = useState("");
  const [leagueId, setLeagueId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newClub = {
      id: Date.now(),
      name: name,
      abbreviation: abbreviation,
      country: country,
      city: city,
      logo: logo,
      leagueId: Number(leagueId)
    };

    dispatch(addClub(newClub));
    navigate("/clubs");
  };

  return (
    <div className="fifa-form-page">
      <div className="fifa-form-hero">
        <span className="fifa-label">CLUB CENTER</span>
        <h1>Créer un club</h1>
        <p>Ajoutez un nouveau club à votre compétition.</p>
      </div>

      <div className="fifa-form-card">
        <div className="fifa-form-heading">
          <span>🏟️</span>
          <div>
            <h2>Nouveau club</h2>
            <p>Remplissez les informations du club.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="fifa-player-form">
          <div className="fifa-form-group">
            <label>Nom du club</label>
            <input
              type="text"
              placeholder="Ex : Real Madrid"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>

          <div className="fifa-form-group">
            <label>Abréviation</label>
            <input
              type="text"
              placeholder="Ex : RMA"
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
                placeholder="Ex : Spain"
                value={country}
                onChange={e => setCountry(e.target.value)}
                required
              />
            </div>

            <div className="fifa-form-group">
              <label>Ville</label>
              <input
                type="text"
                placeholder="Ex : Madrid"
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
              placeholder="https://example.com/logo.png"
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
              Ajouter le club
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

export default AddClubPage;
