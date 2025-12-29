import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../../hooks/useTranslation';
import { ProjectsGrid } from '../../components/ProjectsGrid';
import { GlobalHeader } from '../../components/GlobalHeader';
import '../../translations';

export function LandingPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <GlobalHeader />
      
      {/* Hero Section - Bright & Modern */}
      <div className="bg-white border-b border-gray-100 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-emerald-50"></div>
        
        {/* <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              {t('landing.title')}
            </h1>
            <p className="text-xl text-gray-600 font-medium max-w-2xl mx-auto">
              {t('landing.subtitle')}
            </p>
          </div>
        </div> */}
      </div>

      {/* Projects Grid */}
      {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProjectsGrid showDebugInfo={true} />
      </div> */}

      {/* Footer */}
      {/* <Footer /> */}
    </div>
  );
}

function Footer() {
  const { t } = useTranslation();
  
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1">
            <Link to="/" className="text-xl font-bold text-gray-900 mb-4 block">
              {t('landing.title').split('.')[0]}
            </Link>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              {t('landing.subtitle')}
            </p>
          </div>

          {/* For Buyers */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">{t('roles.buyer')}</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link to="/browse" className="hover:text-primary-600 transition-colors">{t('landing.availableProjects')}</Link></li>
              <li><Link to="/purchase-groups" className="hover:text-primary-600 transition-colors">Purchase Groups</Link></li>
              <li><Link to="/register?role=buyer" className="hover:text-primary-600 transition-colors">{t('auth.signUp')}</Link></li>
            </ul>
          </div>

          {/* For Professionals */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Professionals</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link to="/login?role=broker" className="hover:text-primary-600 transition-colors">{t('roles.broker')}</Link></li>
              <li><Link to="/login?role=developer" className="hover:text-primary-600 transition-colors">{t('roles.developer')}</Link></li>
              <li><Link to="/professional-services" className="hover:text-primary-600 transition-colors">Services</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Resources</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link to="/about" className="hover:text-primary-600 transition-colors">{t('footer.aboutUs')}</Link></li>
              <li><Link to="/contact" className="hover:text-primary-600 transition-colors">{t('footer.contact')}</Link></li>
              <li><Link to="/guides" className="hover:text-primary-600 transition-colors">Guides</Link></li>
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
  );
}



