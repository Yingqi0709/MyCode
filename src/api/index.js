/**
 * 演示版登录接口
 * ------------------------------------------------------------------
 * 本仓库只包含登录页，没有配套后端（原项目的 Spring Boot 服务不在这里）。
 * 所以这里用本地 mock 顶替 `POST /api/auth/login`：
 *   · 账号密码与原系统演示账号一致（密码统一 123456）
 *   · 保留 420ms 网络延迟，登录按钮的「登录中…」状态才看得出来
 *   · 密码错误时抛出异常，由页面提示
 * 想接真后端时，把这个文件换成 axios 请求即可，页面代码不用动。
 */

/** 原系统里的四类演示账号；未列出的账号也能登录，按学生身份处理 */
const ACCOUNTS = {
  student1: { userId: 2, realName: '李欣', role: 'STUDENT', creditScore: 97 },
  student2: { userId: 3, realName: '王瑛淇', role: 'STUDENT', creditScore: 90 },
  student3: { userId: 4, realName: '陈思远', role: 'STUDENT', creditScore: 45 },
  teacher1: { userId: 5, realName: '谈浩', role: 'TEACHER', creditScore: 100 },
  zhang: { userId: 6, realName: '张工', role: 'EQUIP_ADMIN', creditScore: 100 },
  li: { userId: 7, realName: '李工', role: 'EQUIP_ADMIN', creditScore: 100 },
  admin: { userId: 1, realName: '王管理员', role: 'SYS_ADMIN', creditScore: 100 }
}

export const DEMO_PASSWORD = '123456'

export function login({ username, password }) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (password !== DEMO_PASSWORD) {
        reject(new Error('账号或密码错误'))
        return
      }
      const hit = ACCOUNTS[username]
      resolve({
        token: 'demo-' + Date.now().toString(36),
        userId: hit?.userId ?? 100,
        username,
        realName: hit?.realName || username,
        role: hit?.role || 'STUDENT',
        creditScore: hit?.creditScore ?? 100
      })
    }, 420)
  })
}
