
const initialState = {
  clubs: [
    {
      id: 1,
      name: "Manchester City",
      abbreviation: "MCI",
      country: "Angleterre",
      city: "Manchester",
      leagueId: 1,
      logo: ""
    },
    {
      id: 2,
      name: "Arsenal",
      abbreviation: "ARS",
      country: "Angleterre",
      city: "Londres",
      leagueId: 1,
      logo: ""
    },
    {
      id: 3,
      name: "Real Madrid",
      abbreviation: "RMA",
      country: "Espagne",
      city: "Madrid",
      leagueId: 2,
      logo: ""
    },
    {
      id: 4,
      name: "FC Barcelona",
      abbreviation: "FCB",
      country: "Espagne",
      city: "Barcelone",
      leagueId: 2,
      logo: ""
    },
    {
      id: 5,
      name: "Wydad AC",
      abbreviation: "WAC",
      country: "Maroc",
      city: "Casablanca",
      leagueId: 3,
      logo: ""
    },
    {
      id: 6,
      name: "Raja CA",
      abbreviation: "RCA",
      country: "Maroc",
      city: "Casablanca",
      leagueId: 3,
      logo: ""
    },
    {
      id: 7,
      name: "AC Milan",
      abbreviation: "MIL",
      country: "Italie",
      city: "Milan",
      leagueId: 4,
      logo: ""
    }
  ]
};

function clubReducer(state = initialState, action) {

  switch (action.type) {

    case "ADD_CLUB":
      return {
        ...state,
        clubs: [...state.clubs, action.payload]
      };

    case "UPDATE_CLUB":
      return {
        ...state,
        clubs: state.clubs.map(club => {
          if (club.id === action.payload.id) {
            return action.payload;
          }
          return club;
        })
      };

    case "DELETE_CLUB":
      return {
        ...state,
        clubs: state.clubs.filter(club => {
          return club.id !== action.payload;
        })
      };

    default:
      return state;
  }
}

export default clubReducer;
