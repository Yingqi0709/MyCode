import { defineStore } from 'pinia'

const TOKEN_KEY = 'lerms_token'
const USER_KEY = 'lerms_user'

function readUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || 'null')
  } catch (e) {
    return null
  }
}

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem(TOKEN_KEY) || '',
    info: readUser()
  }),
  getters: {
    role: (s) => s.info?.role || '',
    isLogin: (s) => !!s.token,
    isAdmin: (s) => ['EQUIP_ADMIN', 'SYS_ADMIN'].includes(s.info?.role),
    isSysAdmin: (s) => s.info?.role === 'SYS_ADMIN',
    displayName: (s) => s.info?.realName || s.info?.username || '未登录'
  },
  actions: {
    setLogin(data) {
      this.token = data.token
      this.info = {
        userId: data.userId,
        username: data.username,
        realName: data.realName,
        role: data.role,
        creditScore: data.creditScore
      }
      localStorage.setItem(TOKEN_KEY, data.token)
      localStorage.setItem(USER_KEY, JSON.stringify(this.info))
    },
    updateInfo(partial) {
      this.info = { ...this.info, ...partial }
      localStorage.setItem(USER_KEY, JSON.stringify(this.info))
    },
    logout() {
      this.token = ''
      this.info = null
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
    }
  }
})
