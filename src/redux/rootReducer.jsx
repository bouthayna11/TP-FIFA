import { combineReducers } from "redux";
import auth from "./reducers/authentification";
import clubs from "./reducers/clubReducer";
import leagues from "./reducers/leagueReducer";
import matches from "./reducers/matchereducer";
import players from "./reducers/playerReducer";

export default combineReducers({ auth, clubs, leagues, matches, players });
