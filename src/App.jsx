import { useState, useEffect } from 'react';
import DatabaseTreeView from './components/DatabaseTreeView';
import DetailsPanel from './components/DetailsPanel';
import { generateInitialData } from './utils/dataGenerator';
import './App.css';

function App() {
  const [treeData, setTreeData] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);

  useEffect(() => {
    // Load initial data
    const data = generateInitialData();
    setTreeData(data);
  }, []);

  const handleNodeSelect = (node) => {
    setSelectedNode(node);
  };

  return (
    <div className="app">
      <div className="app-container">
        <div className="app-left-panel">
          <DatabaseTreeView
            data={treeData}
            onNodeSelect={handleNodeSelect}
          />
        </div>
        <div className="app-right-panel">
          <DetailsPanel node={selectedNode} />
        </div>
      </div>
    </div>
  );
}

export default App;
