import React from 'react';
import './TestPlanViewer.css';

interface TestPlan {
  // Define the structure of the test plan
  // For example:
  id: string;
  name: string;
  steps: string[];
}

interface TestPlanViewerProps {
  testPlan: TestPlan | null;
  onApprove: () => void;
}

const TestPlanViewer: React.FC<TestPlanViewerProps> = ({ testPlan, onApprove }) => {
  if (!testPlan) {
    return null;
  }

  return (
    <div className="test-plan-viewer">
      <h2>Generated Test Plan</h2>
      <div className="plan-details">
        <h3>{testPlan.name}</h3>
        <ul>
          {testPlan.steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ul>
      </div>
      <button onClick={onApprove}>Approve Test Plan</button>
    </div>
  );
};

export default TestPlanViewer;
