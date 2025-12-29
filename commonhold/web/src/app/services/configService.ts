interface AppConfig {
  API_URL: string;
  WS_URL: string;
  ENVIRONMENT: string;
  APP_NAME: string;
  VERSION: string;
  GOOGLE_CLIENT_ID?: string;
}

class ConfigService {
  private config: AppConfig | null = null;
  private loading = false;

  // Method to clear cache (useful for debugging)
  clearCache() {
    this.config = null;
    console.log('🔄 Config cache cleared');
  }

  async getConfig(): Promise<AppConfig> {
    if (this.config) {
      return this.config;
    }

    if (this.loading) {
      // Wait for ongoing request
      while (this.loading) {
        await new Promise(resolve => setTimeout(resolve, 50));
      }
      if (this.config) {
        return this.config;
      }
    }

    this.loading = true;

    try {
      // Add cache busting to ensure we get the latest config
      const cacheBuster = `?v=${Date.now()}`;
      const response = await fetch(`/config.json${cacheBuster}`);
      if (!response.ok) {
        throw new Error('Failed to fetch config');
      }
      
      const config: AppConfig = await response.json();
      this.config = config;
      return config;
    } catch (error) {
      console.warn('Failed to load config from server, using defaults:', error);
      
      // Fallback configuration for development
      const fallbackConfig: AppConfig = {
        API_URL: 'http://localhost:3333/api',
        WS_URL: 'ws://localhost:3333',
        ENVIRONMENT: 'development',
        APP_NAME: 'Commonhold Platform',
        VERSION: '1.0.0'
        // Note: GOOGLE_CLIENT_ID must be provided in config.json
      };
      
      this.config = fallbackConfig;
      return fallbackConfig;
    } finally {
      this.loading = false;
    }
  }

  // Convenience methods
  async getApiUrl(): Promise<string> {
    const config = await this.getConfig();
    return config.API_URL;
  }

  async getWsUrl(): Promise<string> {
    const config = await this.getConfig();
    return config.WS_URL;
  }

  async getEnvironment(): Promise<string> {
    const config = await this.getConfig();
    return config.ENVIRONMENT;
  }

  async getGoogleClientId(): Promise<string | null> {
    const config = await this.getConfig();
    console.log('🔍 Debug: Full config loaded:', config);
    console.log('🔍 Debug: GOOGLE_CLIENT_ID from config:', config.GOOGLE_CLIENT_ID);
    return config.GOOGLE_CLIENT_ID || null;
  }
}

export const configService = new ConfigService();