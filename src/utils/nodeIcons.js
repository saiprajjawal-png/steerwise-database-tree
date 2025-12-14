/**
 * Icon utility for tree nodes
 * Returns appropriate SVG icon paths based on node type
 */

import { createElement } from 'react';

/**
 * Get icon component for a node based on its type
 */
export function getNodeIcon(nodeType, size = 16) {
  const iconProps = {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  };

  switch (nodeType?.toLowerCase()) {
    case 'user':
      return createElement('svg', iconProps,
        createElement('path', { d: "M8 8C10.2091 8 12 6.20914 12 4C12 1.79086 10.2091 0 8 0C5.79086 0 4 1.79086 4 4C4 6.20914 5.79086 8 8 8Z", fill: "currentColor" }),
        createElement('path', { d: "M8 10C4.68629 10 2 11.7909 2 14V16H14V14C14 11.7909 11.3137 10 8 10Z", fill: "currentColor" })
      );
    
    case 'organization':
      return createElement('svg', iconProps,
        createElement('rect', { x: "2", y: "4", width: "12", height: "10", rx: "1", stroke: "currentColor", strokeWidth: "1.5", fill: "none" }),
        createElement('path', { d: "M6 4V2C6 1.44772 6.44772 1 7 1H9C9.55228 1 10 1.44772 10 2V4", stroke: "currentColor", strokeWidth: "1.5", fill: "none" }),
        createElement('line', { x1: "5", y1: "8", x2: "11", y2: "8", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
        createElement('line', { x1: "5", y1: "11", x2: "9", y2: "11", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      );
    
    case 'data fields':
      return createElement('svg', iconProps,
        createElement('rect', { x: "2", y: "2", width: "12", height: "12", rx: "1", stroke: "currentColor", strokeWidth: "1.5", fill: "none" }),
        createElement('line', { x1: "5", y1: "6", x2: "11", y2: "6", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
        createElement('line', { x1: "5", y1: "9", x2: "11", y2: "9", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
        createElement('line', { x1: "5", y1: "12", x2: "9", y2: "12", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      );
    
    case 'business domain':
      return createElement('svg', iconProps,
        createElement('circle', { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeWidth: "1.5", fill: "none" }),
        createElement('path', { d: "M8 4L8 8L10 10", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" }),
        createElement('circle', { cx: "8", cy: "8", r: "1.5", fill: "currentColor" })
      );
    
    case 'position':
      return createElement('svg', iconProps,
        createElement('path', { d: "M8 2L3 6V14H13V6L8 2Z", stroke: "currentColor", strokeWidth: "1.5", fill: "none", strokeLinejoin: "round" }),
        createElement('line', { x1: "8", y1: "6", x2: "8", y2: "14", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
        createElement('line', { x1: "3", y1: "10", x2: "13", y2: "10", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      );
    
    case 'partner organization':
      return createElement('svg', iconProps,
        createElement('rect', { x: "2", y: "4", width: "6", height: "10", rx: "1", stroke: "currentColor", strokeWidth: "1.5", fill: "none" }),
        createElement('rect', { x: "8", y: "4", width: "6", height: "10", rx: "1", stroke: "currentColor", strokeWidth: "1.5", fill: "none" }),
        createElement('line', { x1: "5", y1: "8", x2: "5", y2: "8", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
        createElement('line', { x1: "11", y1: "8", x2: "11", y2: "8", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      );
    
    case 'location':
      return createElement('svg', iconProps,
        createElement('path', { d: "M8 2C5.79086 2 4 3.79086 4 6C4 9 8 14 8 14C8 14 12 9 12 6C12 3.79086 10.2091 2 8 2Z", stroke: "currentColor", strokeWidth: "1.5", fill: "none" }),
        createElement('circle', { cx: "8", cy: "6", r: "2", stroke: "currentColor", strokeWidth: "1.5", fill: "none" })
      );
    
    case 'root':
      return createElement('svg', iconProps,
        createElement('rect', { x: "2", y: "2", width: "12", height: "12", rx: "2", stroke: "currentColor", strokeWidth: "1.5", fill: "none" }),
        createElement('path', { d: "M5 6L8 9L11 6", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      );
    
    default:
      // Default folder/table icon
      return createElement('svg', iconProps,
        createElement('rect', { x: "2", y: "4", width: "12", height: "10", rx: "1", stroke: "currentColor", strokeWidth: "1.5", fill: "none" }),
        createElement('path', { d: "M2 4L8 1L14 4", stroke: "currentColor", strokeWidth: "1.5", fill: "none", strokeLinejoin: "round" }),
        createElement('line', { x1: "6", y1: "8", x2: "10", y2: "8", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
        createElement('line', { x1: "6", y1: "11", x2: "10", y2: "11", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      );
  }
}

/**
 * Get icon color based on node type
 */
export function getNodeIconColor(nodeType) {
  switch (nodeType?.toLowerCase()) {
    case 'user':
      return '#1976d2';
    case 'organization':
      return '#388e3c';
    case 'data fields':
      return '#f57c00';
    case 'business domain':
      return '#7b1fa2';
    case 'position':
      return '#c2185b';
    case 'partner organization':
      return '#0288d1';
    case 'location':
      return '#d32f2f';
    default:
      return '#666';
  }
}

