import axios from "axios";

export const setLeagues = (leagues) => ({
  type: "SET_LEAGUES",
  payload: leagues
});

export const addLeague = (league) => ({
  type: "ADD_LEAGUE",
  payload: league
});

export const updateLeague = (league) => ({
  type: "UPDATE_LEAGUE",
  payload: league
});

export const deleteLeague = (id) => ({
  type: "DELETE_LEAGUE",
  payload: id
});

export const getLeaguesFromApi = async () => {

  const response = await axios.get(
    "https://worldcup26.ir/get/soccer/leagues"
  );

  let list = response.data;

  if (!Array.isArray(list)) {
    list = list.leagues || list.data || [];
  }

  return list.map((item, index) => {

    return {
      id: item.id || index + 1,
      name: item.name || "",
      country: item.country || "",
      season: item.season || "2026-27",
      year: item.year || 2026,
      logo: item.logo || "",
      status: item.status || "active",
      statistics: {
        matchs: 15,
        clubs: 20
      }
    };

  });
};


export const fetchLeagues = () => {

  return async (dispatch, getState) => {

    try {

      const list = await getLeaguesFromApi();

      if (list.length === 0) {
        return;
      }

      const current = getState().leagues.leagues;

      const extra = list.filter(apiLeague => {

        const exists = current.find(league =>
          league.id == apiLeague.id
        );

        return !exists;

      });

      dispatch(setLeagues([...current, ...extra]));

    } catch (error) {
      console.log("API indisponible", error);
    }

  };

};
