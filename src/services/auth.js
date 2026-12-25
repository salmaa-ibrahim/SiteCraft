import { api } from './api.js'

let currentSession = null
export async function login(email,password) {
  const result=await api.post('auth/login',{email,password})
  currentSession=result.user
  return currentSession
}
export async function logout() {
  try { await api.post('auth/logout',{}) } finally { currentSession=null }
}
export function getSession() { return currentSession }
export async function restoreSession() {
  try {
    const result=await api.get('auth/session')
    currentSession=result.user
    return currentSession
  } catch {
    currentSession=null
    return null
  }
}
export function isAdminSession() { return currentSession?.role==='admin' }
