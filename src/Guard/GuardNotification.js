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
                message: "To all parents/guardian the school will be having a field trip this upcoming 09/12/25..",
                time: "4:20 P.M.",
                ago: "15 mins ago"
            },
            {
                message: "To all parents/guardian the school will be having a field trip this upcoming 09/12/25..",
                time: "12:40 P.M.",
                ago: "3 hrs ago"
            },
            {
                message: "To all parents/guardian the school will be having a field trip this upcoming 09/12/25..",
                time: "12:10 P.M.",
                ago: "3 hrs ago"
            },
            {
                message: "To all parents/guardian the school will be having a field trip this upcoming 09/12/25..",
                time: "6:40 A.M.",
                ago: "8 hrs ago"
            }
        ]
    },
    {
        section: "This Week",
        items: [
            {
                message: "To all parents/guardian the school will be having a field trip this upcoming 09/12/25.",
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

function GuardNotification() {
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

export default GuardNotification;