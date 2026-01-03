import { createContext, useContext, useState, ReactNode, useMemo, useCallback } from 'react';
import { 
  mockBanners, 
  mockFeatures, 
  mockNews, 
  mockNavItems, 
  mockNotifications,
  type Banner,
  type Feature,
  type NewsItem,
  type NavItem,
  type Notification
} from '@/lib/mock-data';
import { useAuth } from '@/contexts/AuthContext';

interface CMSContextType {
  // Data
  banners: Banner[];
  features: Feature[];
  news: NewsItem[];
  navItems: NavItem[];
  notifications: Notification[];
  
  // Banner actions
  setBanners: React.Dispatch<React.SetStateAction<Banner[]>>;
  addBanner: (banner: Omit<Banner, 'id'>) => void;
  updateBanner: (id: string, banner: Partial<Banner>) => void;
  deleteBanner: (id: string) => void;
  
  // Feature actions
  setFeatures: React.Dispatch<React.SetStateAction<Feature[]>>;
  addFeature: (feature: Omit<Feature, 'id'>) => void;
  updateFeature: (id: string, feature: Partial<Feature>) => void;
  deleteFeature: (id: string) => void;
  
  // News actions
  setNews: React.Dispatch<React.SetStateAction<NewsItem[]>>;
  addNews: (news: Omit<NewsItem, 'id'>) => void;
  updateNews: (id: string, news: Partial<NewsItem>) => void;
  deleteNews: (id: string) => void;
  
  // NavItem actions
  setNavItems: React.Dispatch<React.SetStateAction<NavItem[]>>;
  addNavItem: (navItem: Omit<NavItem, 'id'>) => void;
  updateNavItem: (id: string, navItem: Partial<NavItem>) => void;
  deleteNavItem: (id: string) => void;
  
  // Notification actions
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  updateNotification: (id: string, notification: Partial<Notification>) => void;
  deleteNotification: (id: string) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

// Inner provider that uses auth
function CMSProviderInner({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id || 'guest';
  
  const [banners, setBanners] = useState<Banner[]>(mockBanners);
  const [features, setFeatures] = useState<Feature[]>(mockFeatures);
  const [news, setNews] = useState<NewsItem[]>(mockNews);
  const [navItems, setNavItems] = useState<NavItem[]>(mockNavItems);
  const [baseNotifications, setBaseNotifications] = useState<Notification[]>(mockNotifications);
  
  // Track read notifications per user: { [userId]: Set<notificationId> }
  const [userReadNotifications, setUserReadNotifications] = useState<Record<string, Set<string>>>({});

  // Banner actions
  const addBanner = (banner: Omit<Banner, 'id'>) => {
    const newBanner: Banner = { ...banner, id: `banner-${Date.now()}` };
    setBanners(prev => [...prev, newBanner]);
  };

  const updateBanner = (id: string, banner: Partial<Banner>) => {
    setBanners(prev => prev.map(b => b.id === id ? { ...b, ...banner } : b));
  };

  const deleteBanner = (id: string) => {
    setBanners(prev => prev.filter(b => b.id !== id));
  };

  // Feature actions
  const addFeature = (feature: Omit<Feature, 'id'>) => {
    const newFeature: Feature = { ...feature, id: `feature-${Date.now()}` };
    setFeatures(prev => [...prev, newFeature]);
  };

  const updateFeature = (id: string, feature: Partial<Feature>) => {
    setFeatures(prev => prev.map(f => f.id === id ? { ...f, ...feature } : f));
  };

  const deleteFeature = (id: string) => {
    setFeatures(prev => prev.filter(f => f.id !== id));
  };

  // News actions
  const addNews = (newsItem: Omit<NewsItem, 'id'>) => {
    const newNews: NewsItem = { ...newsItem, id: `news-${Date.now()}` };
    setNews(prev => [...prev, newNews]);
  };

  const updateNews = (id: string, newsItem: Partial<NewsItem>) => {
    setNews(prev => prev.map(n => n.id === id ? { ...n, ...newsItem } : n));
  };

  const deleteNews = (id: string) => {
    setNews(prev => prev.filter(n => n.id !== id));
  };

  // NavItem actions
  const addNavItem = (navItem: Omit<NavItem, 'id'>) => {
    const newNavItem: NavItem = { ...navItem, id: `nav-${Date.now()}` };
    setNavItems(prev => [...prev, newNavItem]);
  };

  const updateNavItem = (id: string, navItem: Partial<NavItem>) => {
    setNavItems(prev => prev.map(n => n.id === id ? { ...n, ...navItem } : n));
  };

  const deleteNavItem = (id: string) => {
    setNavItems(prev => prev.filter(n => n.id !== id));
  };

  // Compute notifications with per-user read status
  const notifications = useMemo(() => {
    const userReadSet = userReadNotifications[userId] || new Set<string>();
    return baseNotifications.map(n => ({
      ...n,
      // keep original "globally read" notifications, plus per-user read tracking
      isRead: n.isRead || userReadSet.has(n.id)
    }));
  }, [baseNotifications, userReadNotifications, userId]);

  // Notification actions
  const addNotification = useCallback((notification: Omit<Notification, 'id'>) => {
    const newNotification: Notification = { ...notification, id: `notif-${Date.now()}` };
    setBaseNotifications(prev => [...prev, newNotification]);
  }, []);

  const updateNotification = useCallback((id: string, notification: Partial<Notification>) => {
    setBaseNotifications(prev => prev.map(n => n.id === id ? { ...n, ...notification } : n));
  }, []);

  const deleteNotification = useCallback((id: string) => {
    setBaseNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const markNotificationAsRead = useCallback((id: string) => {
    setUserReadNotifications(prev => {
      const userReadSet = new Set(prev[userId] || []);
      userReadSet.add(id);
      return { ...prev, [userId]: userReadSet };
    });
  }, [userId]);

  const markAllNotificationsAsRead = useCallback(() => {
    setUserReadNotifications(prev => {
      const allIds = new Set(baseNotifications.map(n => n.id));
      return { ...prev, [userId]: allIds };
    });
  }, [userId, baseNotifications]);

  const setNotifications: React.Dispatch<React.SetStateAction<Notification[]>> = useCallback((action) => {
    if (typeof action === 'function') {
      setBaseNotifications(prev => action(prev));
    } else {
      setBaseNotifications(action);
    }
  }, []);

  return (
    <CMSContext.Provider value={{
      banners,
      features,
      news,
      navItems,
      notifications,
      setBanners,
      addBanner,
      updateBanner,
      deleteBanner,
      setFeatures,
      addFeature,
      updateFeature,
      deleteFeature,
      setNews,
      addNews,
      updateNews,
      deleteNews,
      setNavItems,
      addNavItem,
      updateNavItem,
      deleteNavItem,
      setNotifications,
      addNotification,
      updateNotification,
      deleteNotification,
      markNotificationAsRead,
      markAllNotificationsAsRead,
    }}>
      {children}
    </CMSContext.Provider>
  );
}

// Main CMSProvider that wraps the inner provider
export function CMSProvider({ children }: { children: ReactNode }) {
  return <CMSProviderInner>{children}</CMSProviderInner>;
}

export function useCMS() {
  const context = useContext(CMSContext);
  if (context === undefined) {
    // Return a fallback instead of throwing to handle hot-reload edge cases
    console.warn('useCMS called outside of CMSProvider, returning defaults');
    return {
      banners: [],
      features: [],
      news: [],
      navItems: [],
      notifications: [],
      setBanners: () => {},
      addBanner: () => {},
      updateBanner: () => {},
      deleteBanner: () => {},
      setFeatures: () => {},
      addFeature: () => {},
      updateFeature: () => {},
      deleteFeature: () => {},
      setNews: () => {},
      addNews: () => {},
      updateNews: () => {},
      deleteNews: () => {},
      setNavItems: () => {},
      addNavItem: () => {},
      updateNavItem: () => {},
      deleteNavItem: () => {},
      setNotifications: () => {},
      addNotification: () => {},
      updateNotification: () => {},
      deleteNotification: () => {},
      markNotificationAsRead: () => {},
      markAllNotificationsAsRead: () => {},
    } as CMSContextType;
  }
  return context;
}
