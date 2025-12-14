import { memo, useState, useEffect, useRef, useCallback } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { getNodeIcon, getNodeIconColor } from '../utils/nodeIcons';
import './TreeNode.css';

/**
 * Individual tree node component with pagination and virtualization
 * Recursively renders child nodes using the same component
 */
const TreeNode = memo(function TreeNode({
  node,
  level = 0,
  isExpanded,
  onToggle,
  onNodeSelect,
  selectedNodeId,
  itemsPerPage = 10,
  parentExpanded = true,
  isLastSibling = false,
  siblingsCount = 1,
  indexInParent = 0,
  expandedNodesSet,
}) {
  // Use local state if expandedNodesSet is not provided (for backward compatibility)
  const [localExpanded, setLocalExpanded] = useState(false);
  const actualIsExpanded = expandedNodesSet 
    ? expandedNodesSet.has(node.id) 
    : (isExpanded !== undefined ? isExpanded : localExpanded);
  const [currentPage, setCurrentPage] = useState(1);
  const [displayedChildren, setDisplayedChildren] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const nodeRef = useRef(null);
  const [intersectionRef, isNearViewport] = useIntersectionObserver({
    rootMargin: '200px',
    threshold: 0.1,
  });

  // Calculate total pages based on children count
  useEffect(() => {
    if (node.childrenCount > 0) {
      setTotalPages(Math.ceil(node.childrenCount / itemsPerPage));
    }
  }, [node.childrenCount, itemsPerPage]);

  // Load children for current page
  useEffect(() => {
    if (actualIsExpanded && node.hasChildren) {
      const startIndex = (currentPage - 1) * itemsPerPage;
      const endIndex = Math.min(startIndex + itemsPerPage, node.childrenCount);
      
      // Use existing children if available
      if (node.children && node.children.length > 0) {
        // If we have all children loaded, just slice them
        if (node.children.length >= node.childrenCount) {
          const pageChildren = node.children.slice(startIndex, endIndex);
          setDisplayedChildren(pageChildren);
        } else {
          // We have partial children (initial data hint), show what we have for page 1
          if (currentPage === 1) {
            setDisplayedChildren(node.children.slice(0, itemsPerPage));
          } else {
            // For other pages, we'd need to load more data
            // For now, show empty or loading state
            setIsLoading(true);
            setTimeout(() => {
              // In a real app, this would fetch from API
              // For demo, we'll generate placeholder children
              const pageChildren = [];
              for (let i = startIndex; i < endIndex; i++) {
                pageChildren.push({
                  id: `${node.id}/child-${i + 1}`,
                  name: `Child ${i + 1}`,
                  type: node.type || 'Child',
                  level: level + 1,
                  childrenCount: Math.floor(Math.random() * 100),
                  hasChildren: Math.random() > 0.5,
                  children: [],
                });
              }
              setDisplayedChildren(pageChildren);
              setIsLoading(false);
            }, 100);
          }
        }
      } else {
        // No children loaded yet - load initial data hint (first page)
        if (currentPage === 1 && displayedChildren.length === 0) {
          setIsLoading(true);
          // Simulate loading - in real app, this would be an API call
          setTimeout(() => {
            const initialChildren = [];
            const count = Math.min(itemsPerPage, node.childrenCount);
            for (let i = 0; i < count; i++) {
              initialChildren.push({
                id: `${node.id}/child-${i + 1}`,
                name: `Child ${i + 1}`,
                type: node.type || 'Child',
                level: level + 1,
                childrenCount: Math.floor(Math.random() * 100),
                hasChildren: Math.random() > 0.5,
                children: [],
              });
            }
            setDisplayedChildren(initialChildren);
            setIsLoading(false);
          }, 100);
        } else if (currentPage > 1) {
          // Loading other pages
          setIsLoading(true);
          setTimeout(() => {
            const pageChildren = [];
            for (let i = startIndex; i < endIndex; i++) {
              pageChildren.push({
                id: `${node.id}/child-${i + 1}`,
                name: `Child ${i + 1}`,
                type: node.type || 'Child',
                level: level + 1,
                childrenCount: Math.floor(Math.random() * 100),
                hasChildren: Math.random() > 0.5,
                children: [],
              });
            }
            setDisplayedChildren(pageChildren);
            setIsLoading(false);
          }, 100);
        }
      }
    } else {
      setDisplayedChildren([]);
    }
  }, [actualIsExpanded, currentPage, node, itemsPerPage, level]);

  // Prefetch next page when near viewport
  useEffect(() => {
    if (isNearViewport && actualIsExpanded && currentPage < totalPages && !isLoading) {
      // Prefetch next page
      const nextPage = currentPage + 1;
      const startIndex = (nextPage - 1) * itemsPerPage;
      // In real app, prefetch data here
    }
  }, [isNearViewport, actualIsExpanded, currentPage, totalPages, isLoading, itemsPerPage]);

  // Auto-scroll when expanded near bottom
  useEffect(() => {
    if (actualIsExpanded && nodeRef.current) {
      // Use requestAnimationFrame to ensure DOM is updated
      requestAnimationFrame(() => {
        const rect = nodeRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        
        // If node is in bottom 30% of viewport, scroll to keep it visible
        if (rect.bottom > viewportHeight * 0.7) {
          // Find the scrollable parent
          let scrollParent = nodeRef.current.parentElement;
          while (scrollParent && scrollParent !== document.body) {
            const overflow = window.getComputedStyle(scrollParent).overflowY;
            if (overflow === 'auto' || overflow === 'scroll') {
              scrollParent.scrollTo({
                top: scrollParent.scrollTop + (rect.bottom - viewportHeight * 0.7),
                behavior: 'smooth',
              });
              break;
            }
            scrollParent = scrollParent.parentElement;
          }
        }
      });
    }
  }, [actualIsExpanded]);

  const handleToggle = useCallback((e) => {
    e.stopPropagation();
    if (expandedNodesSet) {
      onToggle(node.id);
    } else {
      setLocalExpanded(prev => !prev);
    }
  }, [node.id, onToggle, expandedNodesSet]);

  const handleNodeClick = useCallback(() => {
    onNodeSelect(node);
  }, [node, onNodeSelect]);

  const handlePageChange = useCallback((newPage) => {
    setCurrentPage(newPage);
  }, []);

  const isSelected = selectedNodeId === node.id;
  const hasChildren = node.hasChildren || node.childrenCount > 0;
  const showConnector = level > 0 && parentExpanded;

  return (
    <div
      ref={(el) => {
        nodeRef.current = el;
        intersectionRef.current = el;
      }}
      className={`tree-node tree-node-level-${level}`}
      data-level={level}
      data-node-id={node.id}
    >
      <div className="tree-node-content">
        {/* Connector lines */}
        {showConnector && (
          <>
            <div className="tree-connector-line tree-connector-vertical" />
            {!isLastSibling && (
              <div className="tree-connector-line tree-connector-horizontal" />
            )}
          </>
        )}

        <div
          className={`tree-node-row ${isSelected ? 'tree-node-selected' : ''}`}
          onClick={handleNodeClick}
        >
          {/* Expand/collapse icon */}
          <button
            className={`tree-node-toggle ${actualIsExpanded ? 'tree-node-expanded' : ''}`}
            onClick={handleToggle}
            aria-label={actualIsExpanded ? 'Collapse' : 'Expand'}
            disabled={!hasChildren}
          >
            {hasChildren && (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                {actualIsExpanded ? (
                  <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                ) : (
                  <path d="M4.5 3L7.5 6L4.5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                )}
              </svg>
            )}
          </button>

          {/* Node icon */}
          <div className="tree-node-icon" style={{ color: getNodeIconColor(node.type) }}>
            {getNodeIcon(node.type, 18)}
          </div>

          {/* Node name and info */}
          <div className="tree-node-info">
            <span className="tree-node-name">
              {node.type && <span className="tree-node-type">{node.type}/</span>}
              {node.name}
            </span>
            {node.childrenCount > 0 && (
              <span className="tree-node-count">
                {node.childrenCount.toLocaleString()} Objects
              </span>
            )}
          </div>
        </div>

        {/* Pagination controls */}
        {actualIsExpanded && totalPages > 1 && (
          <div className="tree-node-pagination">
            <button
              onClick={() => handlePageChange(1)}
              disabled={currentPage === 1}
              className="pagination-btn"
              aria-label="First page"
            >
              First
            </button>
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="pagination-btn"
              aria-label="Previous page"
            >
              Previous
            </button>
            <span className="pagination-info">
              {((currentPage - 1) * itemsPerPage + 1).toLocaleString()}-
              {Math.min(currentPage * itemsPerPage, node.childrenCount).toLocaleString()} of{' '}
              {node.childrenCount.toLocaleString()} Objects
            </span>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="pagination-btn"
              aria-label="Next page"
            >
              Next
            </button>
            <button
              onClick={() => handlePageChange(totalPages)}
              disabled={currentPage === totalPages}
              className="pagination-btn"
              aria-label="Last page"
            >
              Last
            </button>
          </div>
        )}
      </div>

      {/* Children container */}
      {actualIsExpanded && hasChildren && (
        <div className="tree-node-children">
          {isLoading ? (
            <div className="tree-node-loading">Loading...</div>
          ) : (
            displayedChildren.map((child, index) => {
              const isLastChild = index === displayedChildren.length - 1;
              // Check if this child is expanded - we need to get expandedNodes from parent
              // For now, we'll pass a function to check expansion state
              return (
                <TreeNode
                  key={child.id}
                  node={child}
                  level={level + 1}
                  isExpanded={typeof onToggle === 'function' ? undefined : false}
                  onToggle={onToggle}
                  onNodeSelect={onNodeSelect}
                  selectedNodeId={selectedNodeId}
                  itemsPerPage={itemsPerPage}
                  parentExpanded={actualIsExpanded}
                  isLastSibling={isLastChild}
                  siblingsCount={displayedChildren.length}
                  indexInParent={index}
                  expandedNodesSet={expandedNodesSet}
                />
              );
            })
          )}
        </div>
      )}
    </div>
  );
});

export default TreeNode;

