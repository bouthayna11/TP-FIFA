import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { updateClub } from "../../redux/actions/clubActions";

function EditClubPage() {

  const { id } = useParams();

  const club = useSelector(state =>
    state.clubs.clubs.find(c => c.id == id)
  );

  const leagues = useSelector(state => state.leagues.leagues);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState(club?.name || "");
  const [abbreviation, setAbbreviation] = useState(club?.abbreviation || "");
  const [country, setCountry] = useState(club?.country || "");
  const [city, setCity] = useState(club?.city || "");
  const [logo, setLogo] = useState(club?.logo || "");
  const [leagueId, setLeagueId] = useState(club?.leagueId || "");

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

  if (!club) {
    return (
      <div className="container">
        <p>Club introuvable.</p>
        <Link to="/clubs">Retour aux clubs</Link>
      </div>
    );
  }

  return (
    <div className="container">

      <h2>Modifier un club</h2>

      <form onSubmit={handleSubmit}>

        <div>
          <label>Nom</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Abréviation</label>
          <input
            type="text"
            value={abbreviation}
            onChange={(e) => setAbbreviation(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Pays</label>
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Ville</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Logo (URL)</label>
          <input
            type="text"
            value={logo}
            onChange={(e) => setLogo(e.target.value)}
          />
        </div>

        <div>
          <label>Championnat</label>
          <select
            value={leagueId}
            onChange={(e) => setLeagueId(e.target.value)}
            required
          >
            <option value="">-- Choisir un championnat --</option>

            {leagues.map(league => (
              <option key={league.id} value={league.id}>
                {league.name}
              </option>
            ))}

          </select>
        </div>

        <button type="submit">Modifier</button>

        <Link to="/clubs">Retour aux clubs</Link>

      </form>

    </div>
  );
}

export default EditClubPage;
