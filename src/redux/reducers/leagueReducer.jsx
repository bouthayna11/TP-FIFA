
const initialState = {
  leagues: [
    {
      id: 1,
      name: "Premier League",
      country: "Angleterre",
      season: "2026-27 English Premier League",
      year: 2026,
      logo: "",
      status: "active",
      statistics: { matchs: 15, clubs: 20 }
    },
    {
      id: 2,
      name: "La Liga",
      country: "Espagne",
      season: "2026-27 Spanish LALIGA",
      year: 2026,
      logo: "",
      status: "active",
      statistics: { matchs: 15, clubs: 20 }
    },
    {
      id: 3,
      name: "Botola Pro",
      country: "Maroc",
      season: "2026-27 Botola",
      year: 2026,
      logo: "",
      status: "active",
      statistics: { matchs: 15, clubs: 20 }
    },
    {
      id: 4,
      name: "Serie A",
      country: "Italie",
      season: "2026-27 Italian Serie a",
      year: 2026,
      logo: "",
      status: "suspendu",
      statistics: { matchs: 15, clubs: 20 }
    }
  ]
};

function leagueReducer(state = initialState, action) {

  switch (action.type) {

    case "SET_LEAGUES":
      return {
        ...state,
        leagues: action.payload
      };

    case "ADD_LEAGUE":
      return {
        ...state,
        leagues: [...state.leagues, action.payload]
      };

    case "UPDATE_LEAGUE":
      return {
        ...state,
        leagues: state.leagues.map(league => {
          if (league.id === action.payload.id) {
            return action.payload;
          }
          return league;
        })
      };

    case "DELETE_LEAGUE":
      return {
        ...state,
        leagues: state.leagues.filter(league => {
          return league.id !== action.payload;
        })
      };

    default:
      return state;
  }
}

export default leagueReducer;
