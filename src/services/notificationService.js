import api from "./api";

export const getNotifications = async () => {
    const response = await api.get("/notifications");
    return response.data;
};

export const addNotification = async (notification) => {
    const response = await api.post("/notifications", notification);
    return response.data;
};