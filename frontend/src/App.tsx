import { Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { LeagueList } from './pages/LeagueList';
import { LeagueDetail } from './pages/LeagueDetail';
import { TeamDetail } from './pages/TeamDetail';
import { PlayerDetail } from './pages/PlayerDetail';
import { Search } from './pages/Search';
import { MyTeams } from './pages/MyTeams';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sports/:sport/leagues" element={<LeagueList />} />
          <Route path="/leagues/:id" element={<LeagueDetail />} />
          <Route path="/teams/:id" element={<TeamDetail />} />
          <Route path="/players/:id" element={<PlayerDetail />} />
          <Route path="/search" element={<Search />} />
          <Route path="/my-teams" element={<MyTeams />} />
        </Routes>
      </main>
    </div>
  );
}
