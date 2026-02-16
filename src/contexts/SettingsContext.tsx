import { createContext, useContext, ReactNode } from 'react';

const SettingsContext = createContext<Settings | undefined>(undefined);

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
};

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const settings: Settings = {
    listSpacing: localStorage.getItem('listSpacing') || '0',
    titleFontSize: localStorage.getItem('titleFontSize') || '16',
    openLinkInNewTab: JSON.parse(localStorage.getItem('openLinkInNewTab') || 'false'),
  };

  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>;
};
