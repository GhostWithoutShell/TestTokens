import React, { useState } from 'react';
import './FileUploader.css';

const FileUploader: React.FC = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [repoUrl, setRepoUrl] = useState('');

  const handleFileDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const droppedFiles = Array.from(event.dataTransfer.files);
    setFiles(droppedFiles);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleGenerate = () => {
    // TODO: Implement test plan generation
    console.log('Generating test plan for:', { files, repoUrl });
  };

  return (
    <div className="file-uploader">
      <div
        className="drop-zone"
        onDrop={handleFileDrop}
        onDragOver={handleDragOver}
      >
        <p>Drag and drop files here</p>
        {files.length > 0 && (
          <ul>
            {files.map((file, index) => (
              <li key={index}>{file.name}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="repo-url">
        <input
          type="text"
          placeholder="Enter repository URL"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
        />
      </div>
      <button onClick={handleGenerate}>Generate Test Plan</button>
    </div>
  );
};

export default FileUploader;
