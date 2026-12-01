
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation
} from "react-router-dom";

import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";

import { fetchLeagues } from "./redux/actions/leagueActions";

import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import LogoutPage from "./pages/auth/LogoutPage";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";

import LeaguesListPage from "./pages/leagues/LeaguesListPage";
import AddLeaguePage from "./pages/leagues/AddLeaguePage";
import EditLeaguePage from "./pages/leagues/EditLeaguePage";
import LeagueDetailPage from "./pages/leagues/LeagueDetailPage";

import ClubsListPage from "./pages/clubs/ClubsListPage";
import AddClubPage from "./pages/clubs/AddClubPage";
import EditClubPage from "./pages/clubs/EditClubPage";
import ClubDetailPage from "./pages/clubs/ClubDetailPage";

import PlayersListPage from "./pages/players/PlayersListPage";
import AddPlayerPage from "./pages/players/AddPlayerPage";
import EditPlayerPage from "./pages/players/EditPlayerPage";
import PlayerDetailPage from "./pages/players/PlayerDetailPage";

import MatchsListPage from "./pages/matchs/MatchsListPage";
import AddMatchPage from "./pages/matchs/AddMatchPage";
import EditMatchPage from "./pages/matchs/EditMatchPage";
import MatchDetailPage from "./pages/matchs/MatchDetailPage";


function Layout() {

  const dispatch = useDispatch();
  const location = useLocation();

  useEffect(() => {
    dispatch(fetchLeagues());
  }, [dispatch]);

  return (
    <>

      {location.pathname !== "/login" &&
       location.pathname !== "/register" && <Navbar />}

      <Routes>


        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />

        <Route path="/leagues" element={<LeaguesListPage />} />
        <Route path="/clubs" element={<ClubsListPage />} />
        <Route path="/players" element={<PlayersListPage />} />
        <Route path="/matchs" element={<MatchsListPage />} />
        <Route path="/logout" element={
          <PrivateRoute>
            <LogoutPage />
          </PrivateRoute>
        } />

        <Route path="/addLeague" element={
          <PrivateRoute>
            <AddLeaguePage />
          </PrivateRoute>
        } />

        <Route path="/leagues/:id" element={
          <PrivateRoute>
            <LeagueDetailPage />
          </PrivateRoute>
        } />

        <Route path="/leagues/:id/edit" element={
          <PrivateRoute>
            <EditLeaguePage />
          </PrivateRoute>
        } />



        <Route path="/addclub" element={
          <PrivateRoute>
            <AddClubPage />
          </PrivateRoute>
        } />

        <Route path="/clubs/:id" element={
          <PrivateRoute>
            <ClubDetailPage />
          </PrivateRoute>
        } />

        <Route path="/clubs/:id/edit" element={
          <PrivateRoute>
            <EditClubPage />
          </PrivateRoute>
        } />



        <Route path="/addplayer" element={
          <PrivateRoute>
            <AddPlayerPage />
          </PrivateRoute>
        } />

        <Route path="/players/:id" element={
          <PrivateRoute>
            <PlayerDetailPage />
          </PrivateRoute>
        } />

        <Route path="/players/:id/edit" element={
          <PrivateRoute>
            <EditPlayerPage />
          </PrivateRoute>
        } />


        {/* Matchs */}

        <Route path="/addMatch" element={
          <PrivateRoute>
            <AddMatchPage />
          </PrivateRoute>
        } />

        <Route path="/matchs/:id" element={
          <PrivateRoute>
            <MatchDetailPage />
          </PrivateRoute>
        } />

        <Route path="/matchs/:id/edit" element={
          <PrivateRoute>
            <EditMatchPage />
          </PrivateRoute>
        } />


        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>

    </>
  );
}


export default function App() {

  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );

}
