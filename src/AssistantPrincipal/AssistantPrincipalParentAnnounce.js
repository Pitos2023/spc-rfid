import React, { useState } from "react";
import "../styles/AssistantPrincipalParentAnnouncement.css";
import bell from '../images/bell.png';

function Navbar() { 
    return <nav className='navbar-assistant'><img src={bell} alt="Notifications" /></nav>; 
}

const recipientOptions = [
    "All Parents",
    "Grade 7 Parents",
    "Grade 8 Parents",
    "Grade 9 Parents",
    "Grade 10 Parents",
    "Custom Group"
];

const messageTypeOptions = [
    "Attendance Alert",
    "General Information",
    "Emergency Alert",
    "Event Reminder"
];

function AssistantPrincipalParentAnnounce() {
    const [recipient, setRecipient] = useState("Grade 9 Parents");
    const [messageType, setMessageType] = useState("Event Reminder");
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        // Add your submit logic here
        alert(`Notification sent to ${recipient} (${messageType}): ${message}`);
    };

    return (
        <>
            <Navbar />
            <div className="notification-container">
                <h2>Send Notification</h2>
                <form onSubmit={handleSubmit}>
                    <label>Recipients</label>
                    <select
                        value={recipient}
                        onChange={e => setRecipient(e.target.value)}
                        className="input"
                    >
                        {recipientOptions.map((option, idx) => (
                            <option key={idx} value={option}>{option}</option>
                        ))}
                    </select>
                    <label>Message Type</label>
                    <select
                        value={messageType}
                        onChange={e => setMessageType(e.target.value)}
                        className="input"
                    >
                        {messageTypeOptions.map((option, idx) => (
                            <option key={idx} value={option}>{option}</option>
                        ))}
                    </select>
                    <label>Message</label>
                    <textarea
                        value={message}
                        onChange={e => setMessage(e.target.value)}
                        className="input"
                        placeholder="Enter your notification message..."
                        rows={4}
                    />
                    <button type="submit" className="send-btn">Send Notification</button>
                </form>
            </div>
        </>
    );
}

export default AssistantPrincipalParentAnnounce;