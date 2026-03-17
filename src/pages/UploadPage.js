import React, { useState } from 'react';
import axios from 'axios';

function UploadPage() {
  const [files, setFiles] = useState([]);
  const [uploadStatus, setUploadStatus] = useState('');

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handleUpload = async () => {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    try {
      const response = await axios.post('/api/upload', formData);
      setUploadStatus('Upload successful!');
    } catch (err) {
      setUploadStatus('Upload failed.');
    }
  };

  return (
    <div>
      <h2>Upload SOO PDF + Drawing PDF</h2>
      <input type="file" multiple onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>
      <div>{uploadStatus}</div>
    </div>
  );
}

export default UploadPage;
