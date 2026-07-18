import api from "./api";

export async function getAllNews(page = 0, size = 10) {

    const response = await api.get(
        `/news?page=${page}&size=${size}`
    );

    return response.data;

}

export async function getNewsById(id){

    const response = await api.get(`/news/${id}`);

    return response.data;

}

export async function addNews(news){

    const response = await api.post("/news", news);

    return response.data;

}

export async function updateNews(id, news){

    const response = await api.put(`/news/${id}`, news);

    return response.data;

}

export async function deleteNews(id){

    await api.delete(`/news/${id}`);

}
export const verifyNews = (id) =>
    api.patch(`/news/${id}/verify`);

export const rejectNews = (id) =>
    api.patch(`/news/${id}/reject`);

export const fetchLatestNews = async () => {
  const response = await api.get("/newsdata/fetch");
  return response.data;
};
export async function searchNews(keyword){

    const response = await api.get(
        `/news/search?keyword=${keyword}`
    );

    return response.data;

}


