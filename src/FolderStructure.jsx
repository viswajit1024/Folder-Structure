// src/FolderStructure.js
import React, { useState } from 'react';

// A single Folder component to render individual folder and file items
const Folder = ({ folder }) => {
  const [isOpen, setIsOpen] = useState(true);  // State to control folder expansion

  const toggleFolder = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div style={{ marginLeft: '20px' }}>
      {/* Display folder name */}
      <div style={{ cursor: 'pointer', fontWeight: 'bold' }} onClick={toggleFolder}>
        {folder.type === 'folder' ? (isOpen ? '📂' : '📁') : '📄'} {folder.name}
      </div>

      {/* Render children if it's a folder and is open */}
      {folder.type === 'folder' && isOpen && folder.children && (
        <div>
          {folder.children.map((child, index) => (
            <Folder key={index} folder={child} />
          ))}
        </div>
      )}
    </div>
  );
};

// Main FolderStructure component that takes folder data as a prop
const FolderStructure = ({ structure }) => {
  return (
    <div>
      {structure.map((folder, index) => (
        <Folder key={index} folder={folder} />
      ))}
    </div>
  );
};

export default FolderStructure;