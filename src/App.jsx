import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './Register';
import Login from './Login';
function App(){
  return (
      <Router>
        <Routes>
          <Route path="/Register" element={<Register/>}/>
          <Route path="/Login" element={<Login/>}/>
          <Route path="/" element={<Register/>}/>
        </Routes>
      </Router>
  );
}
export default App;