import React, { useContext, lazy, Suspense } from 'react'
import { NavLink, Route, Routes, useNavigate, Navigate } from 'react-router'
import { LanguageProvider, useLanguage } from '../i18n/LanguageContext'
import { AuthContext, AuthProvider } from '../auth/AuthContext'
import LoginScreen from '../auth/LoginScreen'
import './App.css'


const LiveStatus = lazy(() => import('../liveStatus/components/LiveStatus'));
const Production = lazy(() => import('../production/components/Production'));
const Stoppage = lazy(() => import('../stoppage/components/Stoppage'));
const Scrap = lazy(() => import('../scrap/components/Scrap'))
const Quality = lazy(() => import('../quality/components/Quality'));
const Recipes = lazy(() => import('../recipes/components/Recipes'));
const Alarms = lazy(() => import('../alarms/components/Alarms'));
const Settings = lazy(() => import('../settings/components/Settings'));
const PersonalSettings = lazy(() => import('../settings/components/PersonalSettings'));

type MenuKey = keyof ReturnType<typeof useLanguage>['t']['sidebar'];


const ROUTE_CONFIG: Record<string, { labelKey: MenuKey; element: React.ReactNode}> = {
  '/live-status': { labelKey: 'livestatus', element: <LiveStatus /> },
  '/production': { labelKey: 'production', element: <Production /> },
  '/stoppage': { labelKey: 'stoppage', element: <Stoppage /> },
  '/scrap': { labelKey: 'scrap', element: <Scrap /> },
  '/quality': { labelKey: 'quality', element: <Quality /> },
  '/recipes': { labelKey: 'recipes', element: <Recipes /> },
  '/alarms': { labelKey: 'alarms', element: <Alarms /> },
  '/settings': { labelKey: 'settings', element: <Settings /> },
  '/personal-settings': { labelKey: 'settings', element: <PersonalSettings /> },
};


const AppContent: React.FC = () => {

  const { setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const auth = useContext(AuthContext);
  if (!auth) {
    throw new Error("Błąd auth");
  }
  
  const { isAuthenticated, isInitializing, isMenuLoading, allowedMenu, user, logout } = auth;

  const allowedItems = allowedMenu.map((item) => ({
    ...item, path: item.page_address
  })).filter((item) => item.path in ROUTE_CONFIG)

  const allowedPaths = new Set(allowedItems.map((item) => item.path));
  
  if (isInitializing || (isAuthenticated && isMenuLoading)) {
    return <div className='authLoading'>{t.common.loading}</div>
  }
  if (!isAuthenticated) {
    return <LoginScreen/>;
  }

  return (
    <div className = "wholeAppContainer">
      <aside>
        <h2>{user?.fname} {user?.sname}</h2>
        <button className='logOutButton' onClick={() => {logout(); navigate('/')}}>{t.common.logout}</button>

        {allowedItems.map((item) => {
          const cfg = ROUTE_CONFIG[item.path];
          const label = cfg ? t.sidebar[cfg.labelKey] : item.title;
          return (
            <NavLink key={item.id ?? item.path} to={item.path} className="navButton">{label}</NavLink>
          );
        })}

        <div className='languageSwitcher'>
          <button onClick={() => setLanguage('pl')}>PL</button>
          <button onClick={() => setLanguage('en')}>ENG</button>
        </div>
      </aside>

      <main>
        <Suspense fallback={<h2>{t.common.loading}</h2>}>
          <Routes>
            <Route path='/' element={null} />
            {Object.entries(ROUTE_CONFIG).map(([path, cfg]) => (
              <Route 
                key={path}
                path={path}
                element={allowedPaths.has(path) ? cfg.element : <Navigate to='/' replace />}
              />
            ))}

            <Route path='*' element={<Navigate to='/' replace />} />
          </Routes>
        </Suspense>
      </main>

    </div>
  )
}

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </LanguageProvider>
  )
}

export default App
