
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { addLeague } from "../../redux/actions/leagueActions";

function AddLeaguePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [season, setSeason] = useState("");
  const [year, setYear] = useState(2026);
  const [status, setStatus] = useState("active");
  const [logo, setLogo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newLeague = {
      id: Date.now(),
      name: name,
      country: country,
      season: season,
      year: Number(year),
      status: status,
      logo: logo,
      statistics: {
        matchs: 0,
        clubs: 0
      }
    };

    dispatch(addLeague(newLeague));
    navigate("/leagues");
  };

  return (
    <div className="fifa-form-page">
      <div className="fifa-form-hero">
        <span className="fifa-label">COMPETITION CENTER</span>
        <h1>Créer un championnat</h1>
        <p>Ajoutez une nouvelle compétition à votre plateforme.</p>
      </div>

      <div className="fifa-form-card">
        <div className="fifa-form-heading">
          <span>🏆</span>
          <div>
            <h2>Nouveau championnat</h2>
            <p>Informations générales de la compétition.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="fifa-player-form">
          <div className="fifa-form-group">
            <label>Nom du championnat</label>
            <input
              type="text"
              placeholder="Ex : Premier League"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>

          <div className="fifa-form-group">
            <label>Pays</label>
            <input
              type="text"
              placeholder="Ex : England"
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
                placeholder="Ex : 2026/2027"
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
              placeholder="https://example.com/logo.png"
              value={logo}
              onChange={e => setLogo(e.target.value)}
            />
          </div>

          <div className="fifa-form-actions">
            <button type="submit" className="fifa-submit-btn">
              Ajouter le championnat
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

export default AddLeaguePage;
