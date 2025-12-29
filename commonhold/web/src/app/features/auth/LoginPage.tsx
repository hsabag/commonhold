import React, { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuth, User, UserRole } from '../../hooks/useAuth';
import { GoogleLoginButton } from '../../components/GoogleLoginButton';
import { apiService } from '../../services/apiService';
import { useTranslation } from '../../hooks/useTranslation';
import { GlobalHeader } from '../../components/GlobalHeader';
import '../../translations';

export function LoginPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { login } = useAuth();
  const [searchParams] = useSearchParams();
  const roleParam = searchParams.get('role');
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const user = await login(formData.email, formData.password);
      console.log('User logged in:', user);
      
      // Redirect based on user's primary role or requested role from URL
      const requestedRole = searchParams.get('role') as 'broker' | 'buyer' | 'developer' | null;
      
      // If user requested a specific role and has that role, use it
      let targetRole = user.getPrimaryRole?.() || 'buyer';
      if (requestedRole && user.hasRole?.(requestedRole)) {
        targetRole = requestedRole;
      }
      
      // Redirect based on target role
      switch (targetRole) {
        case 'broker':
          navigate('/broker');
          break;
        case 'buyer':
          navigate('/buyer/browse');
          break;
        case 'developer':
          navigate('/developer/submit');
          break;
        default:
          navigate('/');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t('auth.loginFailed'));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async (credential: string) => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('🔍 Frontend: Google credential received:', credential?.substring(0, 50) + '...');
      console.log('🔍 Frontend: Role param from URL:', roleParam);
      
      // Send the Google credential to our backend
      const payload = { 
        credential,
        role: roleParam || 'buyer' // Use the role from URL param or default to buyer
      };
      
      console.log('🔍 Frontend: Full payload being sent:', {
        ...payload, 
        credential: credential?.substring(0, 50) + '...',
        credentialLength: credential?.length
      });
      
      console.log('🔍 Frontend: Making POST request to /auth/google...');
      
      const user = await apiService.post<User>('/auth/google', payload);
      
      // Add helper methods to user object for Google login
      const userWithHelpers = {
        ...user,
        getRoles: () => user.userRoles?.map(ur => ur.role) || ['buyer'],
        getPrimaryRole: () => user.userRoles?.find(ur => ur.isPrimary)?.role || 'buyer',
        hasRole: (role: UserRole) => user.userRoles?.some(ur => ur.role === role) || false
      };
      
      // Redirect based on user's primary role or requested role
      const requestedRole = roleParam as 'broker' | 'buyer' | 'developer' | null;
      let targetRole = userWithHelpers.getPrimaryRole();
      if (requestedRole && userWithHelpers.hasRole(requestedRole)) {
        targetRole = requestedRole;
      }
      
      switch (targetRole) {
        case 'broker':
          navigate('/broker');
          break;
        case 'buyer':
          navigate('/buyer/browse');
          break;
        case 'developer':
          navigate('/developer/submit');
          break;
        default:
          navigate('/');
      }
    } catch (err) {
      setError(t('auth.googleLoginFailed'));
      console.error('Google login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <GlobalHeader />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 flex items-center justify-center p-4 pt-20">
      
      <div className="max-w-md w-full">
        <div className="card bg-white shadow-xl">
          <div className="card-body">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                {roleParam 
                  ? t('auth.signInTitle', { role: t(`roles.${roleParam}`) })
                  : t('auth.welcomeBack')
                }
              </h1>
              <p className="text-gray-600">
                {roleParam 
                  ? t('auth.signInAccount', { role: t(`roles.${roleParam}`) })
                  : t('landing.subtitle')
                }
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  {t('auth.email')}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  {t('auth.password')}
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm text-center">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="loading-spinner"></div>
                    <span>{t('common.loading')}</span>
                  </div>
                ) : (
                  t('auth.signIn')
                )}
              </button>
            </form>

            {/* Google Login Section */}
            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">{t('auth.continueWithGoogle')}</span>
                </div>
              </div>

              <div className="mt-6">
                <GoogleLoginButton 
                  onSuccess={handleGoogleLogin}
                  onError={(error) => setError(error)}
                />
              </div>
            </div>

            <div className="text-center mt-8">
              <p className="text-gray-600">
                {t('auth.dontHaveAccount')}{' '}
                <Link to="/register" className="text-primary-600 hover:text-primary-700 font-medium">
                  {t('auth.createAccount')}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}