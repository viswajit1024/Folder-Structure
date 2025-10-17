// src/App.js
import React from 'react';
import FolderStructure from './FolderStructure';
import './App.css';  // CSS for styling

// Sample folder structure data (can be replaced with dynamic data or fetched from an API)
const folderStructure = [
  {
    name: 'src',
    type: 'folder',
    children: [
      {
        name: 'components',
        type: 'folder',
        children: [
          { name: 'Header.js', type: 'file' },
          { name: 'Footer.js', type: 'file' },
        ]
      },
      {
        name: 'assets',
        type: 'folder',
        children: [
          { name: 'logo.png', type: 'file' },
          { name: 'style.css', type: 'file' }
        ]
      },
      { name: 'App.js', type: 'file' }
    ]
  },
  {
    name: 'public',
    type: 'folder',
    children: [
      { name: 'index.html', type: 'file' },
      { name: 'favicon.ico', type: 'file' }
    ]
  }
];

function App() {
  return (
    <div>
      <h1>Folder Structure Viewer</h1>
      <FolderStructure structure={folderStructure} />
    </div>
  );
}

export default App;
