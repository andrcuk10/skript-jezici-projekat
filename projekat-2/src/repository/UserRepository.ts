import baseDomain from './Repository'
import type { UserLogin } from '@/types/user'

const api = `${baseDomain}/auth`

async function userLogin(user: UserLogin): Promise<Response> {
  try {
    return fetch(`${api}/login`, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      method: 'POST',
      body: JSON.stringify(user),
    })
  } catch (error) {
    console.log('Error u fetch', error)
    throw error
  }
}

export default { userLogin }
