import api from "./axios";

export const getTasks = async (params = {}) => {
    const response = await api.get("/", {
        params
    });

    return response.data;
};

export const createTask = async (task) => {
    const response = await api.post("/", task);

    return response.data;
};

export const updateTask = async (id, task) => {
    const response = await api.put(`/${id}`, task);

    return response.data;
};

export const updateTaskStatus = async (id, status) => {
    const response = await api.patch(`/${id}/status`, {
        status
    });

    return response.data;
};

export const deleteTask = async (id) => {
    const response = await api.delete(`/${id}`);

    return response.data;
};

export const deleteCompletedTasks = async () => {
    const response = await api.delete("/completed");

    return response.data;
};