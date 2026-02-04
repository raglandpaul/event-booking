import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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

const ComponentTreeNode = ({ component, level = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(level < 2);
  const hasChildren = component.children && component.children.length > 0;

  return (
    <div className="ml-4">
      <div
        className="flex items-center gap-2 p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 cursor-pointer transition-colors"
        onClick={() => hasChildren && setIsExpanded(!isExpanded)}
      >
        {hasChildren && (
          <Icon
            name={isExpanded ? "ChevronDown" : "ChevronRight"}
            className="w-4 h-4 text-white/60"
          />
        )}
        {!hasChildren && <div className="w-4 h-4" />}
        <Icon name={component.icon} className="w-5 h-5 text-[#5E6AD2]" />
        <span className="text-white font-medium">{component.name}</span>
        <span className="text-white/60 text-sm ml-auto">{component.type}</span>
      </div>
      {hasChildren && isExpanded && (
        <div className="mt-2">
          {component.children.map((child, index) => (
            <ComponentTreeNode key={index} component={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

const ColorPalette = ({ colors }) => {
  return (
    <div className="grid grid-cols-4 gap-3">
      {colors.map((color, index) => (
        <div key={index} className="group cursor-pointer">
          <div
            className="w-full h-16 rounded-lg border border-white/10 group-hover:scale-105 transition-transform"
            style={{ backgroundColor: color.hex }}
          />
          <p className="text-white/80 text-sm mt-2 text-center">{color.name}</p>
          <p className="text-white/60 text-xs text-center">{color.hex}</p>
        </div>
      ))}
    </div>
  );
};

const TypographyCard = ({ typography }) => {
  return (
    <div className="space-y-4">
      {typography.map((font, index) => (
        <div key={index} className="p-4 bg-white/5 rounded-lg border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-medium">{font.name}</span>
            <span className="text-white/60 text-sm">{font.weight}</span>
          </div>
          <div
            className="text-white/80 text-lg"
            style={{ fontFamily: font.family, fontSize: font.size }}
          >
            {font.sample}
          </div>
          <p className="text-white/60 text-xs mt-2">{font.usage}</p>
        </div>
      ))}
    </div>
  );
};

const ExportOption = ({ option, isSelected, onToggle }) => {
  return (
    <div
      className={`p-4 rounded-lg border cursor-pointer transition-all duration-300 ${
        isSelected
          ? 'border-[#5E6AD2] bg-[#5E6AD2]/20'
          : 'border-white/10 bg-white/5 hover:border-white/20'
      }`}
      onClick={onToggle}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <Icon name={option.icon} className="w-6 h-6 text-[#5E6AD2]" />
          <span className="text-white font-semibold">{option.name}</span>
        </div>
        <div
          className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
            isSelected ? 'border-[#5E6AD2] bg-[#5E6AD2]' : 'border-white/40'
          }`}
        >
          {isSelected && <Icon name="Check" className="w-3 h-3 text-white" />}
        </div>
      </div>
      <p className="text-white/70 text-sm">{option.description}</p>
    </div>
  );
};

export default function DesignAnalyzer() {
  const [selectedExports, setSelectedExports] = useState(['react']);
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [activeTab, setActiveTab] = useState('tree');

  const mockComponents = {
    name: 'App',
    type: 'Container',
    icon: 'Layout',
    children: [
      {
        name: 'Header',
        type: 'Component',
        icon: 'PanelTop',
        children: [
          { name: 'Logo', type: 'Image', icon: 'Image' },
          { name: 'Navigation', type: 'Menu', icon: 'Menu' },
          { name: 'CTA Button', type: 'Button', icon: 'Square' }
        ]
      },
      {
        name: 'Hero Section',
        type: 'Section',
        icon: 'RectangleHorizontal',
        children: [
          { name: 'Headline', type: 'Text', icon: 'Type' },
          { name: 'Subtext', type: 'Text', icon: 'Type' },
          { name: 'Primary Button', type: 'Button', icon: 'Square' }
        ]
      },
      {
        name: 'Features Grid',
        type: 'Grid',
        icon: 'Grid3x3',
        children: [
          { name: 'Feature Card 1', type: 'Card', icon: 'Square' },
          { name: 'Feature Card 2', type: 'Card', icon: 'Square' },
          { name: 'Feature Card 3', type: 'Card', icon: 'Square' }
        ]
      }
    ]
  };

  const mockColors = [
    { name: 'Primary', hex: '#5E6AD2', usage: 'Buttons, links' },
    { name: 'Secondary', hex: '#7C3AED', usage: 'Accents' },
    { name: 'Background', hex: '#050506', usage: 'Main background' },
    { name: 'Text', hex: '#FFFFFF', usage: 'Primary text' },
    { name: 'Text Secondary', hex: '#A0AEC0', usage: 'Secondary text' },
    { name: 'Border', hex: '#2D3748', usage: 'Borders' },
    { name: 'Success', hex: '#48BB78', usage: 'Success states' },
    { name: 'Error', hex: '#F56565', usage: 'Error states' }
  ];

  const mockTypography = [
    {
      name: 'Heading 1',
      family: 'Inter',
      size: '48px',
      weight: 'Bold',
      sample: 'The quick brown fox jumps over the lazy dog',
      usage: 'Main headings'
    },
    {
      name: 'Heading 2',
      family: 'Inter',
      size: '36px',
      weight: 'Semibold',
      sample: 'The quick brown fox jumps over the lazy dog',
      usage: 'Section headings'
    },
    {
      name: 'Body Text',
      family: 'Inter',
      size: '16px',
      weight: 'Regular',
      sample: 'The quick brown fox jumps over the lazy dog',
      usage: 'Paragraph text'
    }
  ];

  const exportOptions = [
    {
      id: 'react',
      name: 'React Components',
      description: 'Generate functional React components with hooks',
      icon: 'React'
    },
    {
      id: 'go',
      name: 'Go Backend',
      description: 'Create RESTful APIs with Go and Gin',
      icon: 'Code2'
    },
    {
      id: 'mysql',
      name: 'MySQL Schema',
      description: 'Database schema and migration files',
      icon: 'Database'
    },
    {
      id: 'css',
      name: 'CSS/Styles',
      description: 'Extracted styles and CSS variables',
      icon: 'Palette'
    }
  ];

  const toggleExport = (exportId) => {
    setSelectedExports(prev =>
      prev.includes(exportId)
        ? prev.filter(id => id !== exportId)
        : [...prev, exportId]
    );
  };

  const handleExport = () => {
    // TODO: connect API endpoint /api/analyze/:id
    console.log('Exporting with options:', selectedExports);
  };

  useEffect(() => {
    // Simulate analysis loading
    const timer = setTimeout(() => setIsAnalyzing(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#050506]">
      <Header />
      <main className="max-w-7xl mx-auto px-5vw py-12">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Design Analyzer</h1>
              <p className="text-xl text-white/80">Detailed breakdown of your Figma design</p>
            </div>
            <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2">
              <Icon name="ArrowLeft" className="w-4 h-4" />
              Back to Dashboard
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-white mb-6">Design Preview</h2>
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/10">
                <div className="aspect-video relative">
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop&auto=format"
                    alt="Design Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/1200x800/1a1a2e/eaeaea?text=Design+Preview';
                    }}
                  />
                  {isAnalyzing && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 border-4 border-[#5E6AD2]/20 border-t-[#5E6AD2] rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-white">Analyzing design...</p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">E-commerce Dashboard</h3>
                  <p className="text-white/60 mb-4">Modern shopping platform UI with analytics and product management</p>
                  <div className="flex gap-2">
                    <span className="text-xs bg-[#5E6AD2]/20 text-[#5E6AD2] px-2 py-1 rounded">42 Components</span>
                    <span className="text-xs bg-green-500/20 text-green-500 px-2 py-1 rounded">Ready</span>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-6">Export Options</h2>
              <div className="space-y-4 mb-6">
                {exportOptions.map((option) => (
                  <ExportOption
                    key={option.id}
                    option={option}
                    isSelected={selectedExports.includes(option.id)}
                    onToggle={() => toggleExport(option.id)}
                  />
                ))}
              </div>
              <button
                onClick={handleExport}
                className="w-full bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-white py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Icon name="Download" className="w-5 h-5" />
                Export Selected ({selectedExports.length})
              </button>
            </section>
          </div>

          <div className="space-y-8">
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Component Tree</h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveTab('tree')}
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                      activeTab === 'tree'
                        ? 'bg-[#5E6AD2] text-white'
                        : 'bg-white/10 text-white/80 hover:bg-white/20'
                    }`}
                  >
                    Tree
                  </button>
                  <button
                    onClick={() => setActiveTab('styles')}
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                      activeTab === 'styles'
                        ? 'bg-[#5E6AD2] text-white'
                        : 'bg-white/10 text-white/80 hover:bg-white/20'
                    }`}
                  >
                    Styles
                  </button>
                </div>
              </div>

              {activeTab === 'tree' && (
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <ComponentTreeNode component={mockComponents} />
                </div>
              )}

              {activeTab === 'styles' && (
                <div className="space-y-6">
                  <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                    <h3 className="text-xl font-bold text-white mb-4">Color Palette</h3>
                    <ColorPalette colors={mockColors} />
                  </div>
                  <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                    <h3 className="text-xl font-bold text-white mb-4">Typography</h3>
                    <TypographyCard typography={mockTypography} />
                  </div>
                </div>
              )}
            </section>

            <section>
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4">Analysis Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-white/80">Total Components</span>
                    <span className="text-white font-semibold">42</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/80">Unique Colors</span>
                    <span className="text-white font-semibold">8</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/80">Font Families</span>
                    <span className="text-white font-semibold">1</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/80">Estimated Time</span>
                    <span className="text-white font-semibold">~2 hours</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}