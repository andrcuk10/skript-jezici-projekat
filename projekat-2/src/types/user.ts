export interface UserLogin {
  username: string
  password: string
}

export interface SignUser {
  username: string
  user_id: string
}

export type UserCreationReq = {
  username: string
  password: string
}
