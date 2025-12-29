import React, { useEffect } from 'react';
import { configService } from '../services/configService';

interface GoogleLoginButtonProps {
  onSuccess: (credential: string) => void;
  onError?: (error: string) => void;
  text?: string;
}

interface GoogleResponse {
  credential: string;
}

interface GoogleAccounts {
  id: {
    initialize: (config: { 
      client_id: string; 
      callback: (response: GoogleResponse) => void;
      use_fedcm_for_prompt?: boolean;
    }) => void;
    renderButton: (element: HTMLElement, options: Record<string, unknown>) => void;
  };
}

declare global {
  interface Window {
    google?: {
      accounts: GoogleAccounts;
    };
  }
}

export function GoogleLoginButton({ onSuccess, onError, text = 'Continue with Google' }: GoogleLoginButtonProps) {
  const buttonRef = React.useRef<HTMLDivElement>(null);
  const [isConfigured, setIsConfigured] = React.useState<boolean | null>(null);

  useEffect(() => {
    // Check if Google OAuth is configured
    const checkConfiguration = async () => {
      try {
        const clientId = await configService.getGoogleClientId();
        setIsConfigured(!!clientId);
        
        if (!clientId) {
          console.warn('Google OAuth not configured: GOOGLE_CLIENT_ID missing from config.json');
          return;
        }
      } catch (error) {
        console.error('Failed to check Google OAuth configuration:', error);
        setIsConfigured(false);
      }
    };
    
    checkConfiguration();
  }, []);

  useEffect(() => {
    if (isConfigured === false) {
      return; // Don't load Google scripts if not configured
    }
    
    if (isConfigured === null) {
      return; // Still checking configuration
    }
    
    // Load Google Identity Services
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    
    script.onload = async () => {
      if (window.google && buttonRef.current) {
        try {
          // Get Google Client ID from configuration
          const clientId = await configService.getGoogleClientId();
          
          // Force clear cache and reload config for debugging
          configService.clearCache();
          const freshClientId = await configService.getGoogleClientId();
          
          console.log('🔍 Debug: Client ID loaded from config:', clientId);
          console.log('🔍 Debug: Fresh Client ID after cache clear:', freshClientId);
          console.log('🔍 Debug: Client ID starts with:', clientId?.substring(0, 20) + '...');
          
          if (!clientId) {
            console.error('Google Client ID not configured. Please set GOOGLE_CLIENT_ID in config.json');
            onError?.('Google login not configured');
            return;
          }
          
          console.log('🔍 Debug: Initializing Google OAuth with client ID:', clientId);
          
          window.google.accounts.id.initialize({
            client_id: clientId,
            callback: (response: GoogleResponse) => {
              console.log('🔍 Google OAuth response:', response);
              console.log('🔍 Current origin:', window.location.origin);
              console.log('🔍 Current href:', window.location.href);
              
              if (response && response.credential) {
                console.log('✅ Google credential received, length:', response.credential.length);
                onSuccess(response.credential);
              } else {
                console.error('❌ No credential in Google response:', response);
                onError?.('Failed to get Google credential');
              }
            },
            // Add additional configuration for better CORS handling
            use_fedcm_for_prompt: false,
          });

          // Clear any existing button content
          if (buttonRef.current) {
            buttonRef.current.innerHTML = '';
          }

          window.google.accounts.id.renderButton(
            buttonRef.current,
            {
              theme: 'outline',
              size: 'large',
              text: 'signin_with',
              shape: 'rectangular',
              width: 280, // Use numeric value instead of percentage
            }
          );
        } catch (error) {
          console.error('Failed to initialize Google OAuth:', error);
          onError?.('Failed to load Google authentication');
        }
      }
    };

    script.onerror = () => {
      onError?.('Failed to load Google OAuth');
    };

    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [isConfigured, onSuccess, onError]);

  // Show different states based on configuration
  if (isConfigured === false) {
    return (
      <div className="w-full">
        <button 
          type="button"
          className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-100 text-sm font-medium text-gray-500 cursor-not-allowed"
          disabled
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path fill="#9CA3AF" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#9CA3AF" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#9CA3AF" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#9CA3AF" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Google Login Not Configured
        </button>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div ref={buttonRef} className="w-full flex justify-center min-h-[44px]">
        {/* Fallback button while Google script loads or checking config */}
        {isConfigured === null && (
          <button 
            type="button"
            className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            disabled
          >
            <svg className="w-5 h-5 mr-2 animate-spin" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Checking Configuration...
          </button>
        )}
      </div>
    </div>
  );
}