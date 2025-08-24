import React from "react";
import '../styles/ParentNotif.css';
import bell from '../images/bell.png';

function NavbarNotif() { 
    return <nav className='navbar-notif'><img src={bell} alt="Notifications" /></nav>; 
}

const notifications = [
    {
        section: "Today",
        items: [
            {
                message: "Pitos, Chris Manuel C., has exited the school.",
                time: "4:20 P.M.",
                ago: "15 mins ago"
            },
            {
                message: "Pitos, Chris Manuel C., has entered the school.",
                time: "12:40 P.M.",
                ago: "3 hrs ago"
            },
            {
                message: "Pitos, Chris Manuel C., has exited the school.",
                time: "12:10 P.M.",
                ago: "3 hrs ago"
            },
            {
                message: "Pitos, Chris Manuel C., has entered the school.",
                time: "6:40 A.M.",
                ago: "8 hrs ago"
            }
        ]
    },
    {
        section: "This Week",
        items: [
            {
                message: "Pitos, Chris Manuel C., has exited the school.",
                time: "",
                ago: "1 day ago"
            },
            {
                message: "To all parents/ guard the school is having a exam the students can leave early after the exams are over.",
                time: "",
                ago: "1 day ago"
            },
            {
                message: "Pitos, Chris Manuel C., has entered the school.",
                time: "",
                ago: "1 day ago"
            }
        ]
    }
];

function NotificationList() {
    return (
        <div className="notif-list">
            {notifications.map((section, idx) => (
                <div key={idx} className="notif-section">
                    <div className="notif-section-title">{section.section}</div>
                    {section.items.map((notif, i) => (
                        <div key={i} className="notif-card">
                            <div className="notif-message">{notif.message}</div>
                            <div className="notif-meta">
                                {notif.time && <span className="notif-time">{notif.time}</span>}
                                <span className="notif-ago">{notif.ago}</span>
                            </div>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
}

function ParentNotif() {
    return (
        <>
            <NavbarNotif />
            <div className="parent-notif-container">
                <h1>Notification</h1>
                <NotificationList />
            </div>
        </>
    );
}

export default ParentNotif;