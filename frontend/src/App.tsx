import React, { useContext, useEffect, useState } from 'react'
import Recipes from '../recipes/components/Recipes'
import Settings from '../settings/components/Settings'
import Production from '../production/components/Production'
import Alarms from '../alarms/components/Alarms'
import LiveStatus from '../liveStatus/components/LiveStatus'
import Quality from '../quality/components/Quality'
import Stoppage from '../stoppage/components/Stoppage'
import { LanguageProvider, useLanguage } from '../i18n/LanguageContext'
import { AuthContext, AuthProvider } from '../auth/AuthContext'
import LoginScreen from '../auth/LoginScreen'
import './App.css'


const AppContent: React.FC = () => {
  const [currentModule, setCurrentModule] = useState<string>('dashboard');

  const { language, setLanguage, t } = useLanguage();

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
        <button className='logOutButton' onClick={() => {logout(); setCurrentModule('dashboard')}}>{t.common.logout}</button>
        <button onClick={() => setCurrentModule('liveStatus')} style={{color: 'aliceblue'}}>{t.sidebar.livestatus}</button>
        <button onClick={() => setCurrentModule('production')} style={{color: 'aliceblue'}}>{t.sidebar.production}</button>
        <button onClick={() => setCurrentModule('stoppage')} style={{color: 'aliceblue'}}>{t.sidebar.stoppage}</button>
        <button onClick={() => setCurrentModule('scrap')}>{t.sidebar.scrap}</button>
        <button onClick={() => setCurrentModule('quality')} style={{color: 'aliceblue'}}>{t.sidebar.quality}</button>
        <button onClick={() => setCurrentModule('recipes')} style={{color: 'aliceblue'}}>{t.sidebar.recipes}</button>
        <button onClick={() => setCurrentModule('alarms')} style={{color: 'aliceblue'}}>{t.sidebar.alarms}</button>
        <button onClick={() => setCurrentModule('settings')} style={{color: 'aliceblue'}}>{t.sidebar.settings}</button>
        {/* To be changed for database menu version */}
        <div className='languageSwitcher'>
          <button onClick={() => setLanguage('pl')} style={{color: 'aliceblue'}}>PL</button>
          <button onClick={() => setLanguage('en')} style={{color: 'aliceblue'}}>ENG</button>
        </div>
      </aside>

      <main>
        {currentModule === 'liveStatus' && <LiveStatus />}
        {currentModule === 'production' && <Production />}
        {currentModule === 'stoppage' && <Stoppage />}

        {currentModule === 'quality' && <Quality />}
        {currentModule === 'recipes' && <Recipes />}
        {currentModule === 'alarms' && <Alarms />}
        {currentModule === 'settings' && <Settings />}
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
