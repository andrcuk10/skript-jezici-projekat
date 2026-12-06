import baseDomain from './Repository'
import type { UserLogin, UserCreationReq } from '@/types/user'
import type { APIErrorCommon } from '@/types/errorApi'
import type { UserCreationRes } from '@/types/reponseApi'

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
    throw error
  }
}

async function userRegister(user: UserCreationReq) {
  try {
    const response = await fetch(`${api}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(user),
    })

    if (!response.ok) {
      const errorResult: APIErrorCommon = await response.json()
      throw errorResult
    }

    const result: UserCreationRes = await response.json()
    return result
  } catch (error) {
    throw error
  }
}

export default { userLogin, userRegister }
