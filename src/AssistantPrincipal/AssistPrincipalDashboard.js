import React from "react";
import '../styles/AssistPrincipal.css';
import bell from '../images/bell.png';

function Navbar() { 
    return <nav className='navbar'><img src={bell} alt="Notifications" /></nav>; 
}

function AssistantPrincipalDashboard(){
    return(
        <>
            <Navbar />
            <div>
                <h1>Assistant Principal</h1>
                <></>
            </div>
        </>
    );
}

export default AssistantPrincipalDashboard;