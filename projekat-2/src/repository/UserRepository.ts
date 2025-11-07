import baseDomain from './Repository'
import type { UserLogin } from '@/types/user'

const api = `${baseDomain}/auth`

export function userLogin(user: UserLogin): Promise<Response> {
  return fetch(`${api}/login`, {
    method: 'POST',
    body: JSON.stringify(user),
  })
}
