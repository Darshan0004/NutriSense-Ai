import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ResultScreen from './pages/ResultScreen';
import Layout from './layouts/Layout';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/result" element={<ResultScreen />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
