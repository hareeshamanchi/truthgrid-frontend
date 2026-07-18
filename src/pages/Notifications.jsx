import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import styles from "./Notifications.module.css";

import { getNotifications } from "../services/notificationService";

export default function Notifications() {

    const [notifications, setNotifications] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = async () => {
    try {

        // Try backend first
        const data = await getNotifications();

        if (data && data.length > 0) {
            setNotifications(data);
        } else {
            // Fallback to localStorage
            const local = JSON.parse(
                localStorage.getItem("notifications") || "[]"
            );

            setNotifications(local);
        }

    } catch (error) {

        // Backend failed → use localStorage
        const local = JSON.parse(
            localStorage.getItem("notifications") || "[]"
        );

        setNotifications(local);

    } finally {

        setLoading(false);

    }
};
    return (
        <>
            <Sidebar />
            <Navbar />

            <main className={styles.notificationsPage}>

                <div className={styles.header}>
                    <h1>Notifications</h1>
                    <p>Latest updates from TruthGrid</p>
                </div>

                {loading ? (

                    <p>Loading notifications...</p>

                ) : (

                    <div className={styles.list}>

                        {notifications.length === 0 ? (

                            <p>No notifications available.</p>

                        ) : (

                            notifications.map((notification) => (

                                <div
                                    key={notification.id}
                                    className={styles.card}
                                >

                                    <div>

                                        <h3>{notification.title}</h3>

                                        <p>{notification.message}</p>

                                    </div>

                                    <span>
                                        {
                                            notification.createdAt
                                                ? new Date(notification.createdAt).toLocaleString()
                                                : ""
                                        }
                                    </span>

                                </div>

                            ))

                        )}

                    </div>

                )}

            </main>

        </>
    );
}