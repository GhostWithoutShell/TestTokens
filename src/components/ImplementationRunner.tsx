import React from 'react';
import './ImplementationRunner.css';

interface ImplementationRunnerProps {
  progress: number;
  results: string[];
}

const ImplementationRunner: React.FC<ImplementationRunnerProps> = ({ progress, results }) => {
  return (
    <div className="implementation-runner">
      <h3>Implementation Progress</h3>
      <progress value={progress} max="100" />
      <div className="results">
        <h4>Results:</h4>
        <ul>
          {results.map((result, index) => (
            <li key={index}>{result}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ImplementationRunner;
