import React, { useState } from 'react';
import axios from 'axios';

function ExtractPage() {
  const [filePaths, setFilePaths] = useState('');
  const [rows, setRows] = useState([]);
  const [status, setStatus] = useState('');

  const handleExtract = async () => {
    setStatus('Extracting...');
    try {
      const response = await axios.post('/api/extract', { files: filePaths.split(',').map(f => f.trim()) });
      setRows(response.data.rows || []);
      setStatus('Extraction complete!');
    } catch (err) {
      setStatus('Extraction failed.');
    }
  };

  return (
    <div>
      <h2>Build CEM</h2>
      <input type="text" placeholder="Enter uploaded file paths, comma separated" value={filePaths} onChange={e => setFilePaths(e.target.value)} />
      <button onClick={handleExtract}>Build CEM</button>
      <div>{status}</div>
      <table border="1">
        <thead>
          <tr>
            <th>cause_id</th>
            <th>tag</th>
            <th>service_description</th>
            <th>soo_section</th>
            <th>notes</th>
            <th>effects</th>
            <th>event_category</th>
            <th>citations</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx}>
              <td>{row.cause_id}</td>
              <td>{row.tag}</td>
              <td>{row.service_description}</td>
              <td>{row.soo_section}</td>
              <td>{row.notes}</td>
              <td>{Array.isArray(row.effects) ? row.effects.join('; ') : ''}</td>
              <td>{row.event_category}</td>
              <td>{Array.isArray(row.citations) ? row.citations.join('; ') : ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ExtractPage;
