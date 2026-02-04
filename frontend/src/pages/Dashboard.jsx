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

const ProjectCard = ({ project, onDelete }) => {
  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/10 hover:border-[#5E6AD2]/50 transition-all duration-300 group">
      <div className="aspect-video relative overflow-hidden">
        <img
          src={project.thumbnail}
          alt={project.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Project';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => onDelete(project.id)}
            className="bg-red-500/80 hover:bg-red-500 text-white p-2 rounded-lg transition-colors"
          >
            <Icon name="Trash2" className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{project.name}</h3>
        <p className="text-white/60 text-sm mb-4">{project.description}</p>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs text-white/40">{project.createdAt}</span>
          <div className="flex gap-2">
            {project.techStack.map((tech, index) => (
              <span key={index} className="text-xs bg-white/10 text-white/80 px-2 py-1 rounded">
                {tech}
              </span>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <button className="flex-1 bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-white py-2 px-4 rounded-lg text-sm font-semibold transition-colors">
            View Code
          </button>
          <button className="flex-1 border border-white/20 hover:border-white/40 text-white py-2 px-4 rounded-lg text-sm font-semibold transition-colors">
            Download
          </button>
        </div>
      </div>
    </div>
  );
};

const ImportModal = ({ isOpen, onClose }) => {
  const [figmaUrl, setFigmaUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleImport = () => {
    if (!figmaUrl.trim()) return;
    setIsLoading(true);
    // TODO: connect API endpoint
    setTimeout(() => {
      setIsLoading(false);
      onClose();
      setFigmaUrl('');
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#050506] border border-white/20 rounded-2xl p-8 max-w-md w-full">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-white">Import New Design</h3>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white transition-colors"
          >
            <Icon name="X" className="w-6 h-6" />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-white/80 text-sm mb-2">Figma URL</label>
            <input
              type="url"
              value={figmaUrl}
              onChange={(e) => setFigmaUrl(e.target.value)}
              placeholder="https://www.figma.com/file/..."
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-colors"
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 border border-white/20 hover:border-white/40 text-white py-3 px-4 rounded-lg font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleImport}
              disabled={isLoading}
              className="flex-1 bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 disabled:bg-[#5E6AD2]/50 text-white py-3 px-4 rounded-lg font-semibold transition-colors disabled:cursor-not-allowed"
            >
              {isLoading ? 'Importing...' : 'Import'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ActivityItem = ({ activity }) => {
  const icons = {
    created: 'FilePlus',
    updated: 'RefreshCw',
    deleted: 'Trash2',
    exported: 'Download'
  };

  return (
    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10">
      <div className="w-10 h-10 bg-[#5E6AD2]/20 rounded-lg flex items-center justify-center flex-shrink-0">
        <Icon name={icons[activity.type]} className="w-5 h-5 text-[#5E6AD2]" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white font-medium truncate">{activity.description}</p>
        <p className="text-white/60 text-sm">{activity.timestamp}</p>
      </div>
    </div>
  );
};

export default function Dashboard() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'E-commerce Dashboard',
      description: 'Modern shopping platform UI',
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&auto=format',
      techStack: ['React', 'Go', 'MySQL'],
      createdAt: '2 hours ago'
    },
    {
      id: 2,
      name: 'Task Management App',
      description: 'Team collaboration tool',
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&auto=format',
      techStack: ['React', 'Go'],
      createdAt: '1 day ago'
    },
    {
      id: 3,
      name: 'Portfolio Website',
      description: 'Creative portfolio design',
      thumbnail: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop&auto=format',
      techStack: ['React'],
      createdAt: '3 days ago'
    }
  ]);

  const [activities, setActivities] = useState([
    { id: 1, type: 'created', description: 'Created new project "E-commerce Dashboard"', timestamp: '2 hours ago' },
    { id: 2, type: 'exported', description: 'Exported code for "Task Management App"', timestamp: '1 day ago' },
    { id: 3, type: 'updated', description: 'Updated "Portfolio Website" design', timestamp: '2 days ago' },
    { id: 4, type: 'created', description: 'Created new project "Landing Page"', timestamp: '3 days ago' }
  ]);

  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleDeleteProject = (projectId) => {
    setProjects(projects.filter(p => p.id !== projectId));
    setActivities([...activities, {
      id: Date.now(),
      type: 'deleted',
      description: `Deleted project "${projects.find(p => p.id === projectId)?.name}"`,
      timestamp: 'Just now'
    }]);
  };

  const handleImportNew = () => {
    setIsImportModalOpen(true);
  };

  useEffect(() => {
    // TODO: connect API endpoint /api/projects
    // TODO: connect API endpoint /api/user/profile
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  }, []);

  return (
    <div className="min-h-screen bg-[#050506]">
      <Header />
      <main className="max-w-7xl mx-auto px-5vw py-12">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Dashboard</h1>
          <p className="text-xl text-white/80">Manage your design imports and generated projects</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Your Projects</h2>
                <button
                  onClick={handleImportNew}
                  className="bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-300 flex items-center gap-2"
                >
                  <Icon name="Plus" className="w-4 h-4" />
                  Import Design
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {projects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onDelete={handleDeleteProject}
                  />
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-6">Recent Activity</h2>
              <div className="space-y-3">
                {activities.map((activity) => (
                  <ActivityItem key={activity.id} activity={activity} />
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section>
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-white/80">Total Projects</span>
                    <span className="text-2xl font-bold text-white">{projects.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/80">This Month</span>
                    <span className="text-2xl font-bold text-white">12</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/80">Total Exports</span>
                    <span className="text-2xl font-bold text-white">48</span>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4">Settings</h3>
                <div className="space-y-3">
                  <button className="w-full text-left p-3 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center justify-between">
                    <span>Profile Settings</span>
                    <Icon name="ChevronRight" className="w-4 h-4 text-white/60" />
                  </button>
                  <button className="w-full text-left p-3 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center justify-between">
                    <span>API Keys</span>
                    <Icon name="ChevronRight" className="w-4 h-4 text-white/60" />
                  </button>
                  <button className="w-full text-left p-3 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center justify-between">
                    <span>Billing</span>
                    <Icon name="ChevronRight" className="w-4 h-4 text-white/60" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
      <ImportModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
      />
    </div>
  );
}