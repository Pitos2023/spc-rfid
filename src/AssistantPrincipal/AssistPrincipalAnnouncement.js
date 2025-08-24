import React, { useState } from "react";
import '../styles/AssistPrincipalAnnouncement.css';
import bell from '../images/bell.png';

function Navbar() { 
    return <nav className='navbar-assistant'><img src={bell} alt="Notifications" /></nav>; 
}

const initialAnnouncements = [
    {
        title: "Parent-Teacher Conference",
        category: "Academic",
        date: "Today",
        status: "Published"
    },
    {
        title: "Sports Day Preparation",
        category: "Events",
        date: "Yesterday",
        status: "Published"
    },
    {
        title: "Library Hours Extended",
        category: "General",
        date: "2 days ago",
        status: "Published"
    }
];

function AssistPrincipalAnnouncement() {
    const [announcements, setAnnouncements] = useState(initialAnnouncements);
    const [form, setForm] = useState({
        title: "",
        category: "General",
        message: "",
        sendToParents: false,
        postOnWebsite: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (form.title && form.message) {
            setAnnouncements([
                {
                    title: form.title,
                    category: form.category,
                    date: "Now",
                    status: "Published"
                },
                ...announcements
            ]);
            setForm({
                title: "",
                category: "General",
                message: "",
                sendToParents: false,
                postOnWebsite: false
            });
        }
    };

    return (
        <>
            <Navbar />
            <div className="dashboard-container">
                <div className="announcement-form-container">
                    <h2>Create New Announcement</h2>
                    <form onSubmit={handleSubmit}>
                        <label>Title</label>
                        <input
                            type="text"
                            name="title"
                            placeholder="Announcement title"
                            value={form.title}
                            onChange={handleChange}
                            className="input"
                        />
                        <label>Category</label>
                        <select
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            className="input"
                        >
                            <option value="General">General</option>
                            <option value="Academic">Academic</option>
                            <option value="Events">Events</option>
                        </select>
                        <label>Message</label>
                        <textarea
                            name="message"
                            placeholder="Enter your announcement message..."
                            value={form.message}
                            onChange={handleChange}
                            className="input"
                            rows={4}
                        />
                        <div className="checkbox-group">
                            <label>
                                <input
                                    type="checkbox"
                                    name="sendToParents"
                                    checked={form.sendToParents}
                                    onChange={handleChange}
                                />
                                Send to parents
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    name="postOnWebsite"
                                    checked={form.postOnWebsite}
                                    onChange={handleChange}
                                />
                                Post on website
                            </label>
                        </div>
                        <button type="submit" className="publish-btn">Publish Announcement</button>
                    </form>
                </div>
                <div className="recent-announcements-container">
                    <h2>Recent Announcements</h2>
                    {announcements.map((a, idx) => (
                        <div key={idx} className="announcement-card">
                            <div className="announcement-title-row">
                                <span className="announcement-title">{a.title}</span>
                                <span className="announcement-status">{a.status}</span>
                            </div>
                            <div className="announcement-meta">
                                <span>{a.category}</span>
                                <span>•</span>
                                <span>{a.date}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default AssistPrincipalAnnouncement;