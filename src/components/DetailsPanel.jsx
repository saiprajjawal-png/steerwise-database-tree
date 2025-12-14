import { memo } from 'react';
import './DetailsPanel.css';

/**
 * Details Panel Component
 * Displays detailed information about the selected node
 * Matches the "Well API Unique Well Identifier" design from the reference
 */
const DetailsPanel = memo(function DetailsPanel({ node }) {
  if (!node) {
    return (
      <div className="details-panel">
        <div className="details-panel-empty">
          Select a node to view details
        </div>
      </div>
    );
  }

  // Generate display name based on node type
  const displayName = node.name || 'Unknown';
  const displayType = node.type || '';
  
  return (
    <div className="details-panel">
      <div className="details-panel-header">
        <h2 className="details-panel-title">
          {displayName}
          {displayType && <span className="details-panel-tag">{displayType}</span>}
        </h2>
        {node.standardizedName && (
          <p className="details-panel-standardized-name">
            {node.standardizedName}
          </p>
        )}
        {node.machineName && (
          <p className="details-panel-machine-name">
            {node.machineName}
          </p>
        )}
        {!node.standardizedName && !node.machineName && (
          <>
            <p className="details-panel-standardized-name">
              {displayType ? `${displayType} Node` : 'Database Table Node'}
            </p>
            <p className="details-panel-machine-name">
              {node.id || node.path || 'No identifier'}
            </p>
          </>
        )}
      </div>

      <div className="details-panel-content">
        {/* Domain Value Type Section */}
        <div className="details-section">
          <h3 className="details-section-title">Domain Value Type</h3>
          <div className="details-attributes">
            <div className="details-attribute">
              <span className="details-attribute-label">01 Data Type</span>
              <span className="details-attribute-value">
                {node.dataType || 'Number Special String'}
              </span>
            </div>
            <div className="details-attribute">
              <span className="details-attribute-label">02 Statistical Variable Type</span>
              <span className="details-attribute-value">
                {node.statisticalType || 'Categorical'}
              </span>
            </div>
            <div className="details-attribute">
              <span className="details-attribute-label">03 Is An Array</span>
              <span className="details-attribute-value">
                {node.isArray !== undefined ? String(node.isArray) : 'FALSE'}
              </span>
            </div>
          </div>
        </div>

        {/* Domain Object Identity Section */}
        <div className="details-section">
          <h3 className="details-section-title">Domain Object Identity</h3>
          <div className="details-attributes">
            <div className="details-attribute">
              <span className="details-attribute-label">01 Object Identifier Type</span>
              <span className="details-attribute-value">
                {node.objectIdType || 'Object Real ID'}
              </span>
            </div>
            <div className="details-attribute">
              <span className="details-attribute-label">02 Reference Identifier Type</span>
              <span className="details-attribute-value">
                {node.referenceIdType || 'Not A Reference Identifier'}
              </span>
            </div>
            <div className="details-attribute">
              <span className="details-attribute-label">03 Reference Thing RefURID</span>
              <span className="details-attribute-value">
                {node.refURID || 'Not Applicable'}
              </span>
            </div>
            <div className="details-attribute">
              <span className="details-attribute-label">04 Uniqueness Constraint Type</span>
              <span className="details-attribute-value">
                {node.uniquenessType || 'Unique'}
              </span>
            </div>
            <div className="details-attribute">
              <span className="details-attribute-label">05 Is Object Hash Compute Constituent</span>
              <span className="details-attribute-value">
                {node.isHashConstituent !== undefined ? String(node.isHashConstituent) : 'True'}
              </span>
            </div>
          </div>
        </div>

        {/* Data Privacy Protection Section */}
        <div className="details-section">
          <h3 className="details-section-title">Data Privacy Protection</h3>
          <div className="details-attributes">
            <div className="details-attribute">
              <span className="details-attribute-label">01 Sensitive Information Type</span>
              <span className="details-attribute-value">
                {node.sensitiveType || 'Not A Sensitive Information'}
              </span>
            </div>
            <div className="details-attribute">
              <span className="details-attribute-label">02 Security & Privacy Classification</span>
              <span className="details-attribute-value">
                {node.securityClassification || 'Public'}
              </span>
            </div>
            <div className="details-attribute">
              <span className="details-attribute-label">03 Applicable Data Privacy Regulation</span>
              <span className="details-attribute-value">
                {node.privacyRegulation || 'Not Applicable'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default DetailsPanel;

