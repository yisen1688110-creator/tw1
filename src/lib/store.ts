import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs'
import path from 'path'

export type BlogArticle = {
  id: string
  title: string
  slug: string
  category: string
  coverImage: string
  status: 'draft' | 'published'
  content: string
  createdAt: string
  updatedAt: string
}

export type ContactMessage = {
  id: string
  name: string
  email: string
  message: string
  ip: string
  createdAt: string
}

const dataDir = path.join(process.cwd(), 'data')
const blogFile = path.join(dataDir, 'blog.json')
const msgFile = path.join(dataDir, 'messages.json')

function ensureDir() {
  if (!existsSync(dataDir)) mkdirSync(dataDir, { recursive: true })
}

function loadBlog(): BlogArticle[] {
  try {
    if (existsSync(blogFile)) {
      const text = readFileSync(blogFile, 'utf-8')
      const parsed = JSON.parse(text)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {}
  return []
}

function loadMessages(): ContactMessage[] {
  try {
    if (existsSync(msgFile)) {
      const text = readFileSync(msgFile, 'utf-8')
      const parsed = JSON.parse(text)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {}
  return []
}

function saveBlog(arr: BlogArticle[]) {
  try {
    ensureDir()
    writeFileSync(blogFile, JSON.stringify(arr, null, 2), 'utf-8')
  } catch {}
}

function saveMessages(arr: ContactMessage[]) {
  try {
    ensureDir()
    writeFileSync(msgFile, JSON.stringify(arr, null, 2), 'utf-8')
  } catch {}
}

const blog: BlogArticle[] = loadBlog()
const messages: ContactMessage[] = loadMessages()

export const db = {
  blog,
  messages,
  listMessages(): ContactMessage[] {
    return messages
  },
  deleteMessage(id: string) {
    const i = messages.findIndex(m => String(m.id) === String(id))
    if (i === -1) return false
    messages.splice(i, 1)
    saveMessages(messages)
    return true
  },
  createArticle(data: Omit<BlogArticle, 'id' | 'createdAt' | 'updatedAt'>): BlogArticle {
    const now = new Date().toISOString()
    const rec: BlogArticle = { id: String(Date.now()), createdAt: now, updatedAt: now, ...data }
    const arr = loadBlog()
    arr.unshift(rec)
    saveBlog(arr)
    blog.splice(0, blog.length, ...arr)
    return rec
  },
  listArticles(): BlogArticle[] {
    return loadBlog()
  },
  updateArticle(id: string, patch: Partial<BlogArticle>) {
    const arr = loadBlog()
    const i = arr.findIndex(b => String(b.id) === String(id))
    if (i === -1) return null
    arr[i] = { ...arr[i], ...patch, updatedAt: new Date().toISOString() }
    saveBlog(arr)
    blog.splice(0, blog.length, ...arr)
    return arr[i]
  },
  updateBySlug(slug: string, patch: Partial<BlogArticle>) {
    const arr = loadBlog()
    const idx = arr.findIndex(b => (b.slug || '').toLowerCase().trim() === String(slug).toLowerCase().trim())
    if (idx === -1) return null
    arr[idx] = { ...arr[idx], ...patch, updatedAt: new Date().toISOString() }
    saveBlog(arr)
    blog.splice(0, blog.length, ...arr)
    return arr[idx]
  },
  deleteArticle(id: string) {
    const arr = loadBlog()
    let i = arr.findIndex(b => String(b.id) === String(id))
    if (i === -1) {
      const needle = String(id).toLowerCase().trim()
      i = arr.findIndex(b => (b.slug || '').toLowerCase().trim() === needle)
      if (i === -1) return false
    }
    arr.splice(i, 1)
    saveBlog(arr)
    blog.splice(0, blog.length, ...arr)
    return true
  },
  getBySlug(slug: string) {
    const arr = loadBlog()
    const needle = String(slug).toLowerCase().trim()
    return arr.find(b => (b.slug || '').toLowerCase().trim() === needle) || null
  },
  addMessage(data: Omit<ContactMessage, 'id' | 'createdAt'>) {
    const rec: ContactMessage = { id: String(Date.now()), createdAt: new Date().toISOString(), ...data }
    messages.unshift(rec)
    saveMessages(messages)
    return rec
  }
}
