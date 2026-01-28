/**
 * Home Page
 * 
 * Landing page introducing the Playwright Pro Framework.
 * Provides overview of framework capabilities and links to main features.
 */

import { useAuth } from '@/_core/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { getLoginUrl } from '@/const';
import { useLocation } from 'wouter';
import { Play, BarChart3, Settings, Zap, Shield, Layers } from 'lucide-react';

/**
 * Home component
 */
export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  const handleDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="text-2xl">🎭</div>
          <h1 className="text-xl font-bold text-white">Playwright Pro</h1>
        </div>
        <div>
          {isAuthenticated ? (
            <Button
              onClick={handleDashboard}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
            >
              Go to Dashboard
            </Button>
          ) : (
            <Button
              onClick={() => (window.location.href = getLoginUrl())}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
            >
              Sign In
            </Button>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-8 py-24 text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
          Automated Testing Framework
        </h2>
        <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
          Professional Playwright automation framework with elegant dashboard, comprehensive
          reporting, and real-time test monitoring.
        </p>
        {isAuthenticated ? (
          <Button
            onClick={handleDashboard}
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-6 text-lg"
          >
            <Play className="w-5 h-5 mr-2" />
            Start Testing
          </Button>
        ) : (
          <Button
            onClick={() => (window.location.href = getLoginUrl())}
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-6 text-lg"
          >
            Get Started
          </Button>
        )}
      </section>

      {/* Features Section */}
      <section className="px-8 py-16 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-white mb-12 text-center">Key Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-slate-800 rounded-lg p-8 hover:bg-slate-700 transition-colors">
            <Play className="w-8 h-8 text-purple-400 mb-4" />
            <h4 className="text-lg font-semibold text-white mb-2">Test Execution</h4>
            <p className="text-slate-300">
              Trigger tests with configurable browsers, environments, and test suites
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-slate-800 rounded-lg p-8 hover:bg-slate-700 transition-colors">
            <BarChart3 className="w-8 h-8 text-blue-400 mb-4" />
            <h4 className="text-lg font-semibold text-white mb-2">Real-time Monitoring</h4>
            <p className="text-slate-300">
              Live progress updates and comprehensive test execution status tracking
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-slate-800 rounded-lg p-8 hover:bg-slate-700 transition-colors">
            <Layers className="w-8 h-8 text-emerald-400 mb-4" />
            <h4 className="text-lg font-semibold text-white mb-2">Page Object Model</h4>
            <p className="text-slate-300">
              Maintainable test code with reusable page objects and base classes
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-slate-800 rounded-lg p-8 hover:bg-slate-700 transition-colors">
            <Shield className="w-8 h-8 text-pink-400 mb-4" />
            <h4 className="text-lg font-semibold text-white mb-2">Detailed Reporting</h4>
            <p className="text-slate-300">
              HTML reports with screenshots, videos, traces, and execution logs
            </p>
          </div>

          {/* Feature 5 */}
          <div className="bg-slate-800 rounded-lg p-8 hover:bg-slate-700 transition-colors">
            <Zap className="w-8 h-8 text-yellow-400 mb-4" />
            <h4 className="text-lg font-semibold text-white mb-2">Multi-browser Support</h4>
            <p className="text-slate-300">
              Test across Chromium, Firefox, WebKit, and mobile browsers
            </p>
          </div>

          {/* Feature 6 */}
          <div className="bg-slate-800 rounded-lg p-8 hover:bg-slate-700 transition-colors">
            <Settings className="w-8 h-8 text-orange-400 mb-4" />
            <h4 className="text-lg font-semibold text-white mb-2">Configurations</h4>
            <p className="text-slate-300">
              Save and reuse test execution profiles for quick test runs
            </p>
          </div>
        </div>
      </section>

      {/* Framework Highlights */}
      <section className="px-8 py-16 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-white mb-12 text-center">Framework Highlights</h3>
        <div className="bg-slate-800 rounded-lg p-8 space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
            <p className="text-slate-300">
              <strong className="text-white">Page Object Model (POM)</strong> - Reusable page
              components with base classes and common utilities
            </p>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
            <p className="text-slate-300">
              <strong className="text-white">Environment Configuration</strong> - Support for
              multiple environments (local, staging, production)
            </p>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-2 h-2 bg-emerald-400 rounded-full mt-2 flex-shrink-0" />
            <p className="text-slate-300">
              <strong className="text-white">Custom Reporter</strong> - Beautiful HTML reports
              with detailed metrics and artifacts
            </p>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 flex-shrink-0" />
            <p className="text-slate-300">
              <strong className="text-white">Test Data Management</strong> - Comprehensive test
              data fixtures and factories
            </p>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
            <p className="text-slate-300">
              <strong className="text-white">Cloud Storage</strong> - Automatic artifact storage
              and cleanup with S3 integration
            </p>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0" />
            <p className="text-slate-300">
              <strong className="text-white">Owner Notifications</strong> - Automated alerts on
              test completion with pass/fail summaries
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-8 py-16 text-center border-t border-slate-800">
        <h3 className="text-3xl font-bold text-white mb-6">Ready to Start Testing?</h3>
        <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
          Access the comprehensive test dashboard to execute tests, view reports, and manage
          configurations.
        </p>
        {isAuthenticated ? (
          <Button
            onClick={handleDashboard}
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-6 text-lg"
          >
            <Play className="w-5 h-5 mr-2" />
            Go to Dashboard
          </Button>
        ) : (
          <Button
            onClick={() => (window.location.href = getLoginUrl())}
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-6 text-lg"
          >
            Sign In Now
          </Button>
        )}
      </section>

      {/* Footer */}
      <footer className="px-8 py-8 border-t border-slate-800 text-center text-slate-400">
        <p>Playwright Pro Framework © 2026 | Professional Test Automation</p>
      </footer>
    </div>
  );
}
