import axios from "axios";

const API = axios.create({
  baseURL: "https://crudcrud.com/api/d1a37c4aef864f57b2289bcd3d2094d8/books", 
});

export const getBooks = () => API.get("/");
export const addBook = (data) => API.post("/", data);
export const updateBook = (id, data) => API.put(`/${id}`, data);
export const deleteBook = (id) => API.delete(`/${id}`);
