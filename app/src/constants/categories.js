export const CATEGORY_STYLES = {
  Fiction: { icon: 'book-outline', tint: '#2563EB', background: '#EFF6FF' },
  Romance: { icon: 'heart-outline', tint: '#E11D48', background: '#FFF1F2' },
  Fantasy: { icon: 'sparkles-outline', tint: '#7C3AED', background: '#F5F3FF' },
  Mystery: { icon: 'search-outline', tint: '#0D9488', background: '#F0FDFA' },
  Science: { icon: 'flask-outline', tint: '#059669', background: '#ECFDF5' },
  Technology: { icon: 'hardware-chip-outline', tint: '#0284C7', background: '#F0F9FF' },
  History: { icon: 'time-outline', tint: '#D97706', background: '#FFFBEB' },
  'Self Development': { icon: 'trending-up-outline', tint: '#4F46E5', background: '#EEF2FF' },
};

const DEFAULT_STYLE = { icon: 'library-outline', tint: '#475569', background: '#F1F5F9' };

export const getCategoryStyle = (name) => CATEGORY_STYLES[name] || DEFAULT_STYLE;
