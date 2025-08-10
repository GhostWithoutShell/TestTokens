import React, { createContext, useState, ReactNode } from 'react';

interface TestPlan {
  id: string;
  name: string;
  steps: string[];
}

interface AppState {
  testPlan: TestPlan | null;
  setTestPlan: (plan: TestPlan | null) => void;
  appStatus: string;
  setAppStatus: (status: string) => void;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
}

export const AppContext = createContext<AppState>({
  testPlan: null,
  setTestPlan: () => {},
  appStatus: 'idle',
  setAppStatus: () => {},
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [testPlan, setTestPlan] = useState<TestPlan | null>(null);
  const [appStatus, setAppStatus] = useState('idle');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  return (
    <AppContext.Provider
      value={{
        testPlan,
        setTestPlan,
        appStatus,
        setAppStatus,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
