import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Leaderboard from './pages/Leaderboard';
import DrawChallenge from './pages/DrawChallenge';
import SubmitChallenge from './pages/SubmitChallenge';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tabela" element={<Leaderboard />} />
          <Route path="/wylosuj" element={<DrawChallenge />} />
          <Route path="/zglos" element={<SubmitChallenge />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
