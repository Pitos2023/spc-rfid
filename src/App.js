import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LogIn from './LogIn';
import ParentDashboard from './Parents/ParentDashboard';
import ParentNotif from './Parents/ParentNotif';
import GuardDashboard from './Guard/GuardDashboard';
import AssistPrincipalDashboard from './AssistantPrincipal/AssistPrincipalDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LogIn />} />

        <Route path='/parent-dashboard' element={<ParentDashboard />} />
        <Route path='/parent-notification' element={<ParentNotif/>}/>

        <Route path='/guard-dashboard' element={<GuardDashboard/>}/>

        <Route path='/assistant-principal-dashboard' element={<AssistPrincipalDashboard/>}/>
      </Routes>
    </Router>
  );
}

export default App;
