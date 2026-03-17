import React, { useState } from 'react';
import axios from 'axios';

function ExportPage() {
  const [rows, setRows] = useState('');
  const [status, setStatus] = useState('');

  const handleExport = async () => {
    setStatus('Exporting...');
    try {
      const response = await axios.post('/api/export/excel', { rows: JSON.parse(rows) }, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'cem_output.xlsx');
      document.body.appendChild(link);
      link.click();
      setStatus('Download started!');
    } catch (err) {
      setStatus('Export failed.');
    }
  };

  return (
    <div>
      <h2>Download Excel</h2>
      <textarea placeholder="Paste CEM rows JSON here" value={rows} onChange={e => setRows(e.target.value)} rows={8} cols={60} />
      <button onClick={handleExport}>Download Excel</button>
      <div>{status}</div>
    </div>
  );
}

export default ExportPage;
