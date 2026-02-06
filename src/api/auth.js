import request from '@/utils/request'

// 模拟登录接口
export function login(data) {
  // 在实际项目中，这里会是 return request({...})
  // 为了模拟，我们直接返回一个 Promise
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data.username === 'admin' && data.password === '123456') {
        resolve({
          code: 200,
          data: {
            token: 'mock-token-admin-123456'
          },
          message: '登录成功'
        })
      } else {
        // 为了演示 request.js 的错误拦截，这里虽然 resolve 了，但 code 不是 200
        // 或者也可以直接 reject，取决于后端风格。
        // 这里为了简单模拟 request 拦截器逻辑，我们模拟返回结构
        // 但注意 request.js 拦截器会拦截非 200 code，所以这里我们模拟失败情况需要小心
        // 为了方便，模拟失败时我们直接 reject 或者返回错误 code
        if (data.username !== 'admin') {
            resolve({
                code: 401,
                message: '用户名错误'
            })
        } else {
            resolve({
                code: 401,
                message: '密码错误'
            })
        }
      }
    }, 1000)
  })
}
