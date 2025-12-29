import React from 'react';
import { Link } from 'react-router-dom';
import { ProjectsGrid } from '../../components/ProjectsGrid';
import { GlobalHeader } from '../../components/GlobalHeader';
import { useTranslation } from '../../hooks/useTranslation';

export function BuyerBrowsePage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <GlobalHeader />

      {/* Buyer Context Banner */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-emerald-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {t('buyer.browseTitle')}
            </h1>
            <p className="text-lg text-gray-600">
              {t('buyer.browseSubtitle')}
            </p>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProjectsGrid showDebugInfo={true} />
      </div>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-100 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Company Info */}
            <div className="col-span-1">
              <Link to="/buyer/browse" className="text-xl font-bold text-gray-900 mb-4 block">
                {t('landing.title').split('.')[0]}
              </Link>
              <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                {t('landing.subtitle')}
              </p>
            </div>

            {/* Buyer Resources */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">
                {t('buyer.resources')}
              </h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li><Link to="/buyer/dashboard" className="hover:text-primary-600 transition-colors">My Dashboard</Link></li>
                <li><Link to="/buyer/groups" className="hover:text-primary-600 transition-colors">My Purchase Groups</Link></li>
                <li><Link to="/buyer/favorites" className="hover:text-primary-600 transition-colors">Saved Projects</Link></li>
                <li><Link to="/buyer/help" className="hover:text-primary-600 transition-colors">Help & Support</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Support</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li><Link to="/contact" className="hover:text-primary-600 transition-colors">{t('footer.contact')}</Link></li>
                <li><Link to="/faq" className="hover:text-primary-600 transition-colors">FAQ</Link></li>
                <li><Link to="/guides" className="hover:text-primary-600 transition-colors">Buyer Guides</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8 mt-12">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-sm text-gray-500">
                {t('footer.copyright')}
              </p>
              <div className="flex space-x-8 mt-4 md:mt-0">
                <Link to="/privacy" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">{t('footer.privacy')}</Link>
                <Link to="/terms" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">{t('footer.terms')}</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}