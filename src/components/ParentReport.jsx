import React from 'react';
import { FileText, AlertCircle, Info } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ParentReport = ({ stage1Results, stage2Results, onReset }) => {
  const getRiskColor = (level) => {
    switch(level) {
      case 'low': return '#10b981';
      case 'moderate': return '#f59e0b';
      case 'high': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const chartData = [
    { name: 'Processing Speed', score: stage1Results?.scores?.processingSpeed || 0 },
    { name: 'Accuracy', score: stage1Results?.scores?.accuracy || 0 },
    { name: 'Consistency', score: stage1Results?.scores?.consistency || 0 },
    { name: 'Attention', score: stage1Results?.scores?.attention || 0 }
  ];

  return (
    <div className="report-container">
      <div className="report-header">
        <FileText size={48} />
        <h1>Screening Report</h1>
        <p className="report-date">Generated on {new Date().toLocaleDateString()}</p>
      </div>

      <div className="report-section">
        <h2>Overall Risk Assessment</h2>
        <div 
          className="risk-badge"
          style={{ backgroundColor: getRiskColor(stage1Results?.riskLevel) }}
        >
          {stage1Results?.riskLevel?.toUpperCase() || 'UNKNOWN'} RISK
        </div>
      </div>

      <div className="report-section">
        <h2>Performance Metrics</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="score" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {stage1Results?.indicators?.length > 0 && (
        <div className="report-section">
          <h2>Observed Indicators</h2>
          <ul className="indicators-list">
            {stage1Results.indicators.map((indicator, idx) => (
              <li key={idx} className="indicator-item">
                <AlertCircle size={20} />
                <span>{indicator}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {stage2Results && Object.keys(stage2Results).length > 0 && (
        <div className="report-section">
          <h2>Additional Assessment Results</h2>
          {Object.entries(stage2Results).map(([test, results]) => (
            <div key={test} className="test-result">
              <h3>{test.charAt(0).toUpperCase() + test.slice(1)} Assessment</h3>
              <div className="test-metrics">
                <div className="metric">
                  <span className="metric-label">Accuracy:</span>
                  <span className="metric-value">{(results.accuracy * 100).toFixed(1)}%</span>
                </div>
                {results.avgReactionTime && (
                  <div className="metric">
                    <span className="metric-label">Avg Response Time:</span>
                    <span className="metric-value">{results.avgReactionTime.toFixed(0)}ms</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="report-section recommendations">
        <h2>Recommendations</h2>
        <div className="recommendation-card">
          <Info size={24} />
          <div>
            <h3>Next Steps</h3>
            {stage1Results?.riskLevel === 'low' ? (
              <p>No immediate concerns detected. Continue regular monitoring and supportive learning practices.</p>
            ) : (
              <>
                <p>We recommend consulting with a learning specialist or educational psychologist for a comprehensive evaluation.</p>
                <ul>
                  <li>Schedule an appointment with your child's school counselor</li>
                  <li>Consider a professional psychoeducational assessment</li>
                  <li>Maintain open communication with teachers</li>
                  <li>Provide supportive learning environment at home</li>
                </ul>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="report-actions">
        <button onClick={() => alert('Download PDF feature coming soon!')}>
          Download Report (PDF)
        </button>
        <button onClick={onReset}>
          Start New Screening
        </button>
      </div>

      <div className="disclaimer">
        <small>
          Important: This is a screening tool, not a diagnostic instrument. Results should be interpreted by qualified professionals.
        </small>
      </div>
    </div>
  );
};

export default ParentReport;
