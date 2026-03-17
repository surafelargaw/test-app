import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import logo from './logo.svg';
import './App.css';
import UploadPage from './pages/UploadPage';
import ExtractPage from './pages/ExtractPage';
import ExportPage from './pages/ExportPage';

function App() {
  return (
    <Router>
      <nav>
        <ul>
          <li><Link to="/upload">Upload</Link></li>
          <li><Link to="/extract">Extract</Link></li>
          <li><Link to="/export">Export</Link></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/extract" element={<ExtractPage />} />
        <Route path="/export" element={<ExportPage />} />
        <Route path="*" element={<UploadPage />} />
      </Routes>
    </Router>
  );
}

export default App;
