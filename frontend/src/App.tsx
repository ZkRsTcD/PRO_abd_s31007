import React, { useContext, lazy, Suspense, useState } from 'react'
import { NavLink, Route, Routes, useNavigate } from 'react-router'
//import Recipes from '../recipes/components/Recipes'
//import Settings from '../settings/components/Settings'
//import Production from '../production/components/Production'
//import Alarms from '../alarms/components/Alarms'
//import LiveStatus from '../liveStatus/components/LiveStatus'
//import Quality from '../quality/components/Quality'
//import Stoppage from '../stoppage/components/Stoppage'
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


const AppContent: React.FC = () => {
  //const [currentModule, setCurrentModule] = useState<string>('dashboard');

  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const auth = useContext(AuthContext);
  if (!auth) {
    throw new Error("Błąd auth");
  }
  
  const { isAuthenticated, isInitializing, user, logout } = auth;

  if (isInitializing) {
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

        <NavLink to="/livestatus" className="navButton">{t.sidebar.livestatus}</NavLink>
        <NavLink to="/production" className="navButton">{t.sidebar.production}</NavLink>
        <NavLink to="/stoppage" className="navButton">{t.sidebar.stoppage}</NavLink>
        <NavLink to="/scrap" className="navButton">{t.sidebar.scrap}</NavLink>
        <NavLink to="/quality" className="navButton">{t.sidebar.quality}</NavLink>
        <NavLink to="/recipes" className="navButton">{t.sidebar.recipes}</NavLink>
        <NavLink to="/alarms" className="navButton">{t.sidebar.alarms}</NavLink>
        <NavLink to="/settings" className="navButton">{t.sidebar.settings}</NavLink>
        {/* To be changed for database menu version */}

        <div className='languageSwitcher'>
          <button onClick={() => setLanguage('pl')}>PL</button>
          <button onClick={() => setLanguage('en')}>ENG</button>
        </div>
      </aside>

      <main>
        <Suspense fallback={<h2>{t.common.loading}</h2>}>
          <Routes>
            <Route path='/'/>
            <Route path='/livestatus' element={<LiveStatus />}/>
            <Route path='/production' element={<Production />}/>
            <Route path='/stoppage' element={<Stoppage />}/>
            <Route path='/scrap' element={<Scrap />}/>
            <Route path='/quality' element={<Quality />}/>
            <Route path='/recipes' element={<Recipes />}/>
            <Route path='/alarms' element={<Alarms />}/>
            <Route path='/settings' element={<Settings />}/>
            <Route path='*' />
          </Routes>
        </Suspense>
      </main>

    </div>
  )
}

{/* <button className='logOutButton' onClick={() => {logout(); setCurrentModule('dashboard')}}>{t.common.logout}</button>
        <button onClick={() => setCurrentModule('liveStatus')}>{t.sidebar.livestatus}</button>
        <button onClick={() => setCurrentModule('production')}>{t.sidebar.production}</button>
        <button onClick={() => setCurrentModule('stoppage')}>{t.sidebar.stoppage}</button>
        <button onClick={() => setCurrentModule('scrap')} style={{color: 'rgb(97, 97, 97)'}}>{t.sidebar.scrap}</button>
        <button onClick={() => setCurrentModule('quality')}>{t.sidebar.quality}</button>
        <button onClick={() => setCurrentModule('recipes')}>{t.sidebar.recipes}</button>
        <button onClick={() => setCurrentModule('alarms')}>{t.sidebar.alarms}</button>
        <button onClick={() => setCurrentModule('settings')}>{t.sidebar.settings}</button> */}

{/* {currentModule === 'liveStatus' && <LiveStatus />}
        {currentModule === 'production' && <Production />}
        {currentModule === 'stoppage' && <Stoppage />}

        {currentModule === 'quality' && <Quality />}
        {currentModule === 'recipes' && <Recipes />}
        {currentModule === 'alarms' && <Alarms />}
        {currentModule === 'settings' && <Settings />} */}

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
