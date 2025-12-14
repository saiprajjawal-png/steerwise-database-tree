import { useState, useCallback, useMemo } from 'react';
import TreeNode from './TreeNode';
import { useViewport } from '../hooks/useViewport';
import './DatabaseTreeView.css';

/**
 * Main Database Tree View Component
 * Handles the hierarchical tree structure with virtualization and pagination
 */
export default function DatabaseTreeView({ data, onNodeSelect }) {
  const [expandedNodes, setExpandedNodes] = useState(new Set());
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const viewport = useViewport();

  // Calculate items per page based on viewport
  const itemsPerPage = useMemo(() => {
    const height = viewport.height;
    if (height >= 2160) return 15; // 4K+
    if (height >= 1440) return 12; // QHD
    return 10; // Full HD
  }, [viewport.height]);

  const handleToggle = useCallback((nodeId) => {
    setExpandedNodes((prev) => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  }, []);

  const handleNodeSelect = useCallback((node) => {
    setSelectedNodeId(node.id);
    if (onNodeSelect) {
      onNodeSelect(node);
    }
  }, [onNodeSelect]);

  if (!data) {
    return <div className="database-tree-view-empty">No data available</div>;
  }

  return (
    <div className="database-tree-view">
      <div className="database-tree-view-header">
        <h2 className="database-tree-view-title">{data.name}</h2>
        <div className="database-tree-view-stats">
          <span className="stat-item">
            {data.childrenCount?.toLocaleString() || 0} Objects
          </span>
          <span className="stat-item">
            {formatBytes(data.totalSize || 0)} ({data.totalSize?.toLocaleString() || 0} Bytes)
          </span>
        </div>
        {data.description && (
          <p className="database-tree-view-description">{data.description}</p>
        )}
        <div className="database-tree-view-filter-bar">
          <span className="filter-stat">{data.childrenCount?.toLocaleString() || 0} Objects</span>
          <span className="filter-stat">3 Tree Depth</span>
          <span className="filter-stat">200 Fields</span>
          <span className="filter-stat">{formatBytes(data.totalSize || 0)}</span>
        </div>
      </div>

      <div className="database-tree-view-content">
        {data.children && data.children.length > 0 ? (
          data.children.map((child, index) => {
            const isLastChild = index === data.children.length - 1;
            return (
              <TreeNode
                key={child.id}
                node={child}
                level={0}
                isExpanded={expandedNodes.has(child.id)}
                onToggle={handleToggle}
                onNodeSelect={handleNodeSelect}
                selectedNodeId={selectedNodeId}
                itemsPerPage={itemsPerPage}
                parentExpanded={true}
                isLastSibling={isLastChild}
                siblingsCount={data.children.length}
                indexInParent={index}
                expandedNodesSet={expandedNodes}
              />
            );
          })
        ) : (
          <div className="database-tree-view-empty">No items available</div>
        )}
      </div>
    </div>
  );
}

/**
 * Format bytes to human-readable format
 */
function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(3)} ${sizes[i]}`;
}

