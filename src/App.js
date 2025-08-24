import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LogIn from './LogIn';
import ParentDashboard from './Parents/ParentDashboard';
import ParentNotif from './Parents/ParentNotif';
import GuardDashboard from './Guard/GuardDashboard';
import GuardNotification from './Guard/GuardNotification';
import AssistPrincipalAnnouncement from './AssistantPrincipal/AssistPrincipalAnnouncement';
import AssistantPrincipalParentAnnounce from './AssistantPrincipal/AssistantPrincipalParentAnnounce';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LogIn />} />

        <Route path='/parent-dashboard' element={<ParentDashboard />} />
        <Route path='/parent-notification' element={<ParentNotif/>}/>

        <Route path='/guard-dashboard' element={<GuardDashboard/>}/>
        <Route path='/guard-notification' element={<GuardNotification/>}/>

        <Route path='/assistant-principal-announcement' element={<AssistPrincipalAnnouncement/>}/>
        <Route path='/assistant-principal-parent-announcement' element={<AssistantPrincipalParentAnnounce/>}/>
      </Routes>
    </Router>
  );
}

export default App;
