import Constants from 'expo-constants';
import { Platform } from 'react-native';

const DEFAULT_PORT = 5000;

/**
 * Saat development dengan Expo Go, ambil IP laptop dari host dev server Expo.
 * Dengan cara ini aplikasi otomatis memakai IP yang sama dengan Metro bundler,
 * sehingga tidak perlu mengedit IP secara manual selama HP dan laptop
 * berada di jaringan Wi-Fi yang sama.
 */
const getExpoDevHost = () => {
  const hostUri =
    Constants.expoConfig?.hostUri ||
    Constants.expoGoConfig?.debuggerHost ||
    Constants.manifest2?.extra?.expoGo?.debuggerHost ||
    '';

  const host = String(hostUri).split('?')[0].split('/')[0].split(':')[0];

  if (host && host !== 'localhost' && host !== '127.0.0.1') return host;
  return null;
};

const normalizeApiUrl = (url) => {
  const clean = String(url).trim().replace(/\/+$/, '');
  return clean.endsWith('/api') ? clean : `${clean}/api`;
};

const fallbackHost = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
const autoHost = getExpoDevHost() || fallbackHost;

/**
 * Prioritas konfigurasi:
 * 1. EXPO_PUBLIC_API_URL dari file app/.env
 * 2. IP otomatis dari Expo dev server + port 5000
 */
export const API_BASE_URL = normalizeApiUrl(
  process.env.EXPO_PUBLIC_API_URL || `http://${autoHost}:${DEFAULT_PORT}`
);

export const API_ORIGIN = API_BASE_URL.replace(/\/api$/, '');
