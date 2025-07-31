import NodeCache from 'node-cache';

export interface LocationData {
  country: string;
  city: string;
  timezone: string;
  countryCode: string;
}

export class LocationService {
  private cache: NodeCache;

  constructor() {
    // Cache for 24 hours (86400 seconds)
    this.cache = new NodeCache({ stdTTL: 86400 });
  }

  async getLocationData(ipAddress: string): Promise<LocationData> {
    const cacheKey = `location_${ipAddress}`;
    
    // Check cache first
    const cachedData = this.cache.get<LocationData>(cacheKey);
    if (cachedData) {
      return cachedData;
    }

    // Handle null or invalid IP addresses
    if (ipAddress === "null" || !ipAddress || this.isPrivateIP(ipAddress)) {
      const defaultLocation: LocationData = {
        country: "Unknown",
        city: "Unknown", 
        timezone: "Unknown",
        countryCode: "Unknown"
      };
      return defaultLocation;
    }

    try {
      // Use ip-api.com for geolocation (free tier)
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      
      const response = await fetch(`http://ip-api.com/json/${ipAddress}`, {
        method: 'GET',
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json() as any;
      
      const locationData: LocationData = {
        country: data.country || "Unknown",
        city: data.city || "Unknown",
        timezone: data.timezone || "Unknown", 
        countryCode: data.countryCode || "Unknown"
      };

      // Cache the result
      this.cache.set(cacheKey, locationData);
      
      return locationData;

    } catch (error) {
      console.error(`Failed to get location for IP ${ipAddress}:`, error);
      
      // Return default values on error
      const defaultLocation: LocationData = {
        country: "Unknown",
        city: "Unknown",
        timezone: "Unknown",
        countryCode: "Unknown"
      };
      
      // Cache the default result to avoid repeated failed requests
      this.cache.set(cacheKey, defaultLocation, 300); // Cache for 5 minutes only
      
      return defaultLocation;
    }
  }

  private isPrivateIP(ip: string): boolean {
    // Check for private IP address ranges
    const privateRanges = [
      /^10\./,                    // 10.0.0.0/8
      /^172\.(1[6-9]|2[0-9]|3[01])\./, // 172.16.0.0/12
      /^192\.168\./,              // 192.168.0.0/16
      /^127\./,                   // 127.0.0.0/8 (localhost)
      /^169\.254\./,              // 169.254.0.0/16 (link-local)
      /^::1$/,                    // IPv6 localhost
      /^fe80:/                    // IPv6 link-local
    ];

    return privateRanges.some(range => range.test(ip));
  }

  // Get timezone offset from timezone string
  getTimezoneOffset(timezone: string): number {
    try {
      if (timezone === "Unknown") return 0;
      
      const now = new Date();
      const utc = new Date(now.getTime() + (now.getTimezoneOffset() * 60000));
      const targetTime = new Date(utc.toLocaleString("en-US", { timeZone: timezone }));
      
      return (targetTime.getTime() - utc.getTime()) / (1000 * 60 * 60); // Hours
    } catch (error) {
      console.error(`Invalid timezone: ${timezone}`, error);
      return 0;
    }
  }

  // Clear cache (useful for testing or maintenance)
  clearCache(): void {
    this.cache.flushAll();
  }

  // Get cache statistics
  getCacheStats(): { keys: number; hits: number; misses: number } {
    const stats = this.cache.getStats();
    return {
      keys: stats.keys,
      hits: stats.hits,
      misses: stats.misses
    };
  }
}