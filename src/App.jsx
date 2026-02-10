import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import BrowserRouter from './BrowserRouter';
import Routes from './Routes';
import Route from './Route';
import Link from './Link';

function App() {
  return (
    <BrowserRouter>
      {}
      <nav>
        <Link to="/BrowserRouter">BrowserRouter</Link> |{" "}
        <Link to="/Routes">Routes</Link> |{" "}
        <Link to="/Route">Route</Link>
         <Link to="/Link">Link</Link>
      </nav>

      {}
      <Routes>
        <Route path="/BrowserRouter" element={<BrowserRouter />} />
        <Route path="/Routes" element={<Routes />} />
        <Route path="/Route" element={<Route />} />
         <Route path="/Link" element={<Link />} />
      </Routes>
    </BrowserRouter>
  );
}

function Routes() {
  return <h1>Routes</h1>;
}

function Route() {
  return <h1>Route</h1>;
}

function Link() {
  return <h1>Link</h1>;
}

function App() {
  return (
    <BrowserRouter>
      {}
      <nav>
        <Link to="/BrowserRouter">BrowserRouter</Link> |{" "}
        <Link to="/Routes">Routes</Link> |{" "}
        <Link to="/Route">Route</Link>
        <Link to="/Link">Link</Link>
      </nav>

      {}
      <Routes>
        <Route path="/BrowserRouter" element={<BrowserRouter />} />
        <Route path="/Routes" element={<Routes />} />
        <Route path="/Route" element={<Route />} />
         <Route path="/Link" element={<Link />} />
      </Routes>
    </BrowserRouter>
  );
}