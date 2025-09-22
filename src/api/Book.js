
import axios from 'axios'
import { API_BASE, RESOURCE } from '../../config'

const instance = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000
})

export async function getBooks() {
  const res = await instance.get(`/${RESOURCE}`)
  return res.data || []
}

export async function createBook(book) {
  const res = await instance.post(`/${RESOURCE}`, book)
  return res.data
}

export async function updateBook(id, book) {
  const res = await instance.put(`/${RESOURCE}/${id}`, book)
  return res.data
}

export async function deleteBook(id) {
  const res = await instance.delete(`/${RESOURCE}/${id}`)
  return res.data
}

export default instance
