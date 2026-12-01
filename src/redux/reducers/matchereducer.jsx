const initialState = {
  matchs: [
    {
      id: 1, leagueId: 1, homeClubId: 1, awayClubId: 2,
      date: "2026-01-10", homeScore: 2, awayScore: 1,
      status: "Terminé", duration: 90, scorers: [1, 1, 3],
    },
    {
      id: 2, leagueId: 2, homeClubId: 3, awayClubId: 4,
      date: "2026-01-15", homeScore: 2, awayScore: 2,
      status: "Terminé", duration: 90, scorers: [4, 5],
    },
    {
      id: 3, leagueId: 3, homeClubId: 5, awayClubId: 6,
      date: "2026-11-22", homeScore: null, awayScore: null,
      status: "À venir", duration: 0, scorers: [],
    },
    {
      id: 4, leagueId: 4, homeClubId: 7, awayClubId: 3,
      date: "2026-11-25", homeScore: null, awayScore: null,
      status: "À venir", duration: 0, scorers: [],
    },
    {
      id: 5, leagueId: 1, homeClubId: 2, awayClubId: 1,
      date: "2026-11-28", homeScore: null, awayScore: null,
      status: "À venir", duration: 0, scorers: [],
    },
  ],
};

const matchReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_MATCH":
      return { ...state, matchs: [...state.matchs, action.payload] };
    case "UPDATE_MATCH":
      return { ...state, matchs: state.matchs.map((m) => (m.id === action.payload.id ? action.payload : m)) };
    case "DELETE_MATCH":
      return { ...state, matchs: state.matchs.filter((m) => m.id !== action.payload) };
    default:
      return state;
  }
};

export default matchReducer;
