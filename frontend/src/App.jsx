import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from '@pages/Dashboard';
import DesignAnalyzer from '@pages/Design Analyzer';
import Home from '@pages/Home';
import Login from '@pages/Login';
import Pricing from '@pages/Pricing';
import SignUp from '@pages/Sign Up';
import CodeEditor from '@pages/Code Editor';

export default function App() {
  return (
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/analyze" element={<DesignAnalyzer />} />
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/editor/:projectId" element={<CodeEditor />} />
    </Routes>
  );
}