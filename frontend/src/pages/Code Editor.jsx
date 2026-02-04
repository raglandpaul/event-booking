import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-[#050506]/80 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5vw py-4 flex items-center justify-between">
        <div className="text-white font-bold text-xl">FigmaToCode</div>
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-white/80 hover:text-white transition-colors">Home</Link>
          <Link to="/login" className="text-white/80 hover:text-white transition-colors">Login</Link>
          <Link to="/dashboard" className="text-white/80 hover:text-white transition-colors">Dashboard</Link>
        </nav>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#050506] border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-5vw text-center text-white/60">
        <p>© 2024 FigmaToCode. All rights reserved.</p>
      </div>
    </footer>
  );
};

const FileTreeNode = ({ file, onSelect, selectedFile }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const hasChildren = file.children && file.children.length > 0;
  const isSelected = selectedFile?.path === file.path;

  const getFileIcon = (type, name) => {
    if (type === 'folder') return 'Folder';
    if (name.endsWith('.jsx') || name.endsWith('.tsx')) return 'FileCode';
    if (name.endsWith('.js') || name.endsWith('.ts')) return 'FileCode';
    if (name.endsWith('.go')) return 'FileCode';
    if (name.endsWith('.sql')) return 'Database';
    if (name.endsWith('.css') || name.endsWith('.scss')) return 'FileCode';
    if (name.endsWith('.json')) return 'FileJson';
    return 'File';
  };

  return (
    <div>
      <div
        className={`flex items-center gap-2 px-3 py-2 rounded cursor-pointer transition-colors ${
          isSelected
            ? 'bg-[#5E6AD2]/20 text-white'
            : 'text-white/80 hover:bg-white/10 hover:text-white'
        }`}
        onClick={() => {
          if (file.type === 'file') {
            onSelect(file);
          } else if (hasChildren) {
            setIsExpanded(!isExpanded);
          }
        }}
      >
        {hasChildren && (
          <Icon
            name={isExpanded ? 'ChevronDown' : 'ChevronRight'}
            className="w-4 h-4 flex-shrink-0"
          />
        )}
        {!hasChildren && <div className="w-4 h-4 flex-shrink-0" />}
        <Icon name={getFileIcon(file.type, file.name)} className="w-4 h-4 flex-shrink-0" />
        <span className="text-sm truncate">{file.name}</span>
      </div>
      {hasChildren && isExpanded && (
        <div className="ml-4">
          {file.children.map((child, index) => (
            <FileTreeNode
              key={index}
              file={child}
              onSelect={onSelect}
              selectedFile={selectedFile}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const CodeEditor = ({ file }) => {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');

  useEffect(() => {
    if (file) {
      setCode(file.content);
      if (file.name.endsWith('.jsx') || file.name.endsWith('.tsx')) setLanguage('javascript');
      else if (file.name.endsWith('.go')) setLanguage('go');
      else if (file.name.endsWith('.sql')) setLanguage('sql');
      else if (file.name.endsWith('.css')) setLanguage('css');
      else setLanguage('javascript');
    }
  }, [file]);

  const highlightSyntax = (code, language) => {
    const keywords = {
      javascript: ['import', 'export', 'const', 'let', 'var', 'function', 'return', 'class', 'extends', 'component', 'useState', 'useEffect'],
      go: ['package', 'import', 'func', 'return', 'struct', 'interface', 'type', 'const', 'var'],
      sql: ['SELECT', 'FROM', 'WHERE', 'INSERT', 'UPDATE', 'DELETE', 'CREATE', 'TABLE', 'ALTER'],
      css: ['color', 'background', 'font', 'margin', 'padding', 'display', 'flex', 'grid', 'border']
    };

    const lines = code.split('\n');
    return lines.map((line, index) => {
      let highlightedLine = line;
      if (keywords[language]) {
        keywords[language].forEach(keyword => {
          const regex = new RegExp(`\\b${keyword}\\b`, 'g');
          highlightedLine = highlightedLine.replace(regex, `<span class="text-[#5E6AD2]">${keyword}</span>`);
        });
      }
      return (
        <div key={index} className="flex">
          <span className="text-white/40 select-none pr-4 text-right" style={{ minWidth: '3rem' }}>
            {index + 1}
          </span>
          <pre className="flex-1 text-white/90" dangerouslySetInnerHTML={{ __html: highlightedLine || '&nbsp;' }} />
        </div>
      );
    });
  };

  return (
    <div className="bg-[#0a0a0b] rounded-lg overflow-hidden border border-white/10 h-full">
      <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Icon name="FileCode" className="w-4 h-4 text-[#5E6AD2]" />
          <span className="text-white text-sm font-medium">{file?.name || 'Select a file'}</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="text-white/60 hover:text-white transition-colors">
            <Icon name="Copy" className="w-4 h-4" />
          </button>
          <button className="text-white/60 hover:text-white transition-colors">
            <Icon name="Download" className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="p-4 overflow-auto h-full" style={{ maxHeight: 'calc(100% - 60px)' }}>
        {file ? (
          <div className="font-mono text-sm leading-6">
            {highlightSyntax(code, language)}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-white/60">
            <div className="text-center">
              <Icon name="FileCode" className="w-12 h-12 mx-auto mb-4 text-white/40" />
              <p>Select a file to view its contents</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const PreviewPanel = ({ selectedFile }) => {
  const [previewMode, setPreviewMode] = useState('desktop');

  const isReactFile = selectedFile?.name.endsWith('.jsx') || selectedFile?.name.endsWith('.tsx');

  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-lg overflow-hidden border border-white/10 h-full">
      <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Icon name="Eye" className="w-4 h-4 text-[#5E6AD2]" />
          <span className="text-white text-sm font-medium">Preview</span>
        </div>
        {isReactFile && (
          <div className="flex gap-1">
            <button
              onClick={() => setPreviewMode('desktop')}
              className={`p-1.5 rounded transition-colors ${
                previewMode === 'desktop'
                  ? 'bg-[#5E6AD2] text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Icon name="Monitor" className="w-4 h-4" />
            </button>
            <button
              onClick={() => setPreviewMode('tablet')}
              className={`p-1.5 rounded transition-colors ${
                previewMode === 'tablet'
                  ? 'bg-[#5E6AD2] text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Icon name="Tablet" className="w-4 h-4" />
            </button>
            <button
              onClick={() => setPreviewMode('mobile')}
              className={`p-1.5 rounded transition-colors ${
                previewMode === 'mobile'
                  ? 'bg-[#5E6AD2] text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Icon name="Smartphone" className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
      <div className="p-4 h-full" style={{ maxHeight: 'calc(100% - 60px)' }}>
        {isReactFile ? (
          <div className={`border border-white/20 rounded-lg overflow-hidden h-full flex items-center justify-center bg-white ${
            previewMode === 'mobile' ? 'max-w-sm mx-auto' : 
            previewMode === 'tablet' ? 'max-w-md mx-auto' : ''
          }`}>
            <div className="text-center text-gray-600 p-8">
              <Icon name="Monitor" className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <p className="font-medium mb-2">Component Preview</p>
              <p className="text-sm text-gray-500">Live preview would appear here</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-white/60">
            <div className="text-center">
              <Icon name="FileCode" className="w-12 h-12 mx-auto mb-4 text-white/40" />
              <p>Preview not available for this file type</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default function CodeEditor() {
  const { projectId } = useParams();
  const [selectedFile, setSelectedFile] = useState(null);
  const [showPreview, setShowPreview] = useState(true);

  const mockFiles = {
    name: 'ecommerce-dashboard',
    type: 'folder',
    children: [
      {
        name: 'frontend',
        type: 'folder',
        children: [
          {
            name: 'src',
            type: 'folder',
            children: [
              {
                name: 'App.jsx',
                type: 'file',
                path: '/frontend/src/App.jsx',
                content: `import React, { useState } from 'react';
import { Dashboard, Sidebar, Header } from './components';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="app">
      <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <div className="app-body">
        <Sidebar isOpen={sidebarOpen} />
        <Dashboard />
      </div>
    </div>
  );
}

export default App;`
              },
              {
                name: 'components',
                type: 'folder',
                children: [
                  {
                    name: 'Dashboard.jsx',
                    type: 'file',
                    path: '/frontend/src/components/Dashboard.jsx',
                    content: `import React from 'react';
import { Card, Metric, Chart } from './ui';

export const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>E-commerce Dashboard</h1>
        <p>Welcome back! Here's what's happening.</p>
      </div>
      
      <div className="metrics-grid">
        <Metric title="Total Sales" value="$24,500" change="+12%" />
        <Metric title="Orders" value="1,234" change="+8%" />
        <Metric title="Customers" value="892" change="+15%" />
        <Metric title="Conversion" value="3.2%" change="+2%" />
      </div>
      
      <div className="charts-grid">
        <Chart type="line" title="Sales Trend" />
        <Chart type="bar" title="Top Products" />
      </div>
    </div>
  );
};`
                  },
                  {
                    name: 'Header.jsx',
                    type: 'file',
                    path: '/frontend/src/components/Header.jsx',
                    content: `import React from 'react';
import { Bell, Search, User } from 'lucide-react';

export const Header = ({ onToggleSidebar }) => {
  return (
    <header className="header">
      <div className="header-left">
        <button onClick={onToggleSidebar} className="menu-button">
          <Menu />
        </button>
        <h2>Dashboard</h2>
      </div>
      
      <div className="header-right">
        <div className="search-bar">
          <Search />
          <input type="text" placeholder="Search..." />
        </div>
        <button className="notification-button">
          <Bell />
        </button>
        <div className="user-avatar">
          <User />
        </div>
      </div>
    </header>
  );
};`
                  }
                ]
              },
              {
                name: 'App.css',
                type: 'file',
                path: '/frontend/src/App.css',
                content: `.app {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.app-body {
  display: flex;
  min-height: calc(100vh - 60px);
}

.dashboard {
  flex: 1;
  padding: 2rem;
}

.dashboard-header {
  margin-bottom: 2rem;
}

.dashboard-header h1 {
  font-size: 2rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 0.5rem;
}

.dashboard-header p {
  color: #666;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 1.5rem;
}`
              }
            ]
          },
          {
            name: 'package.json',
            type: 'file',
            path: '/frontend/package.json',
            content: `{
  "name": "ecommerce-dashboard",
  "version": "1.0.0",
  "description": "E-commerce dashboard built with React",
  "main": "index.js",
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.8.0",
    "lucide-react": "^0.263.0"
  },
  "devDependencies": {
    "react-scripts": "5.0.1"
  }
}`
          }
        ]
      },
      {
        name: 'backend',
        type: 'folder',
        children: [
          {
            name: 'main.go',
            type: 'file',
            path: '/backend/main.go',
            content: `package main

import (
    "log"
    "net/http"
    
    "github.com/gin-gonic/gin"
    "github.com/joho/godotenv"
)

func main() {
    // Load environment variables
    err := godotenv.Load()
    if err != nil {
        log.Fatal("Error loading .env file")
    }

    // Initialize Gin router
    router := gin.Default()

    // Setup routes
    setupRoutes(router)

    // Start server
    port := os.Getenv("PORT")
    if port == "" {
        port = "8080"
    }
    
    log.Printf("Server starting on port %s", port)
    log.Fatal(router.Run(":" + port))
}

func setupRoutes(router *gin.Engine) {
    // API routes
    api := router.Group("/api/v1")
    {
        api.GET("/dashboard", getDashboardData)
        api.GET("/metrics", getMetrics)
        api.GET("/orders", getOrders)
        api.GET("/products", getProducts)
    }
}`
          },
          {
            name: 'handlers.go',
            type: 'file',
            path: '/backend/handlers.go',
            content: `package main

import (
    "net/http"
    "github.com/gin-gonic/gin"
)

type DashboardData struct {
    TotalSales   float64 \`json:"total_sales"\`
    TotalOrders  int     \`json:"total_orders"\`
    TotalCustomers int   \`json:"total_customers"\`
    ConversionRate float64 \`json:"conversion_rate"\`
}

func getDashboardData(c *gin.Context) {
    data := DashboardData{
        TotalSales:   24500.00,
        TotalOrders:  1234,
        TotalCustomers: 892,
        ConversionRate: 3.2,
    }
    
    c.JSON(http.StatusOK, gin.H{
        "success": true,
        "data": data,
    })
}`
          }
        ]
      },
      {
        name: 'database',
        type: 'folder',
        children: [
          {
            name: 'schema.sql',
            type: 'file',
            path: '/database/schema.sql',
            content: `-- E-commerce Database Schema

CREATE DATABASE IF NOT EXISTS ecommerce;
USE ecommerce;

-- Users table
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock_quantity INT DEFAULT 0,
    category_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);`
          }
        ]
      }
    ]
  };

  const handleExport = (format) => {
    // TODO: connect API endpoint /api/projects/:id/files
    console.log(`Exporting project as ${format}`);
  };

  const handleGitHubExport = () => {
    // TODO: connect GitHub export API
    console.log('Exporting to GitHub');
  };

  return (
    <div className="min-h-screen bg-[#050506]">
      <Header />
      <main className="flex h-screen pt-16">
        <div className="w-64 bg-[#0a0a0b] border-r border-white/10 p-4 overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-white font-semibold">Files</h2>
            <button className="text-white/60 hover:text-white transition-colors">
              <Icon name="FolderPlus" className="w-4 h-4" />
            </button>
          </div>
          <FileTreeNode
            file={mockFiles}
            onSelect={setSelectedFile}
            selectedFile={selectedFile}
          />
        </div>

        <div className="flex-1 flex">
          <div className="flex-1 p-4">
            <CodeEditor file={selectedFile} />
          </div>

          {showPreview && (
            <div className="w-96 p-4 border-l border-white/10">
              <PreviewPanel selectedFile={selectedFile} />
            </div>
          )}
        </div>

        <div className="fixed bottom-4 right-4 flex gap-2">
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-lg transition-colors"
            title={showPreview ? 'Hide Preview' : 'Show Preview'}
          >
            <Icon name={showPreview ? "EyeOff" : "Eye"} className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleExport('zip')}
            className="bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-white px-4 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2"
          >
            <Icon name="Download" className="w-5 h-5" />
            Download
          </button>
          <button
            onClick={handleGitHubExport}
            className="bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2"
          >
            <Icon name="Github" className="w-5 h-5" />
            Export to GitHub
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}