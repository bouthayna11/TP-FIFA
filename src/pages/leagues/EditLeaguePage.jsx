
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { updateLeague } from "../../redux/actions/leagueActions";

function EditLeagueForm({ league }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState(league.name || "");
  const [country, setCountry] = useState(league.country || "");
  const [season, setSeason] = useState(league.season || "");
  const [year, setYear] = useState(league.year || 2026);
  const [status, setStatus] = useState(league.status || "active");
  const [logo, setLogo] = useState(league.logo || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedLeague = {
      ...league,
      name: name,
      country: country,
      season: season,
      year: Number(year),
      status: status,
      logo: logo
    };

    dispatch(updateLeague(updatedLeague));
    navigate("/leagues");
  };

  return (
    <div className="fifa-form-page">
      <div className="fifa-form-hero">
        <span className="fifa-label">COMPETITION CENTER</span>
        <h1>Modifier le championnat</h1>
        <p>Mettez à jour les informations de la compétition.</p>
      </div>

      <div className="fifa-form-card">
        <div className="fifa-form-heading">
          <span>🏆</span>
          <div>
            <h2>Informations du championnat</h2>
            <p>Modifiez les détails ci-dessous.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="fifa-player-form">
          <div className="fifa-form-group">
            <label>Nom du championnat</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>

          <div className="fifa-form-group">
            <label>Pays</label>
            <input
              type="text"
              value={country}
              onChange={e => setCountry(e.target.value)}
              required
            />
          </div>

          <div className="fifa-form-row">
            <div className="fifa-form-group">
              <label>Saison</label>
              <input
                type="text"
                value={season}
                onChange={e => setSeason(e.target.value)}
                required
              />
            </div>

            <div className="fifa-form-group">
              <label>Année</label>
              <input
                type="number"
                min="1900"
                value={year}
                onChange={e => setYear(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="fifa-form-group">
            <label>Statut</label>
            <select
              value={status}
              onChange={e => setStatus(e.target.value)}
            >
              <option value="active">Actif</option>
              <option value="suspendu">Suspendu</option>
            </select>
          </div>

          <div className="fifa-form-group">
            <label>Logo (URL)</label>
            <input
              type="text"
              value={logo}
              onChange={e => setLogo(e.target.value)}
            />
          </div>

          <div className="fifa-form-actions">
            <button type="submit" className="fifa-submit-btn">
              Enregistrer les modifications
            </button>

            <Link to="/leagues" className="fifa-cancel-btn">
              Annuler
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

function EditLeaguePage() {
  const { id } = useParams();

  const league = useSelector(state =>
    state.leagues.leagues.find(l => l.id == id)
  );

  if (!league) {
    return (
      <div className="fifa-empty-page">
        <h2>Championnat introuvable</h2>
        <Link to="/leagues" className="fifa-cancel-btn">
          Retour aux championnats
        </Link>
      </div>
    );
  }

  return <EditLeagueForm league={league} />;
}

export default EditLeaguePage;
