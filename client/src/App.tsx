
import { Routes, Route } from 'react-router-dom';

import Explore from './pages/Explore';
import Prompt from './pages/Prompt';

function App() {
  return (
    <Routes>
      {/* <Route path="/" element={<>Yo</>} /> */}
      <Route path="/" element={<Explore />} />
      <Route path="/prompt" element={<Prompt />} />
    </Routes>
  );
}

export default App
