<template>
  <div class="login-container">
    <!-- 左上角 Logo -->
    <div class="logo-container">
      <div class="logo-icon">
        <!-- 简单的 CSS 模拟图标，或者使用 SVG -->
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#00D2FF"/>
          <path d="M2 17L12 22L22 17" stroke="#00D2FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M2 12L12 17L22 12" stroke="#00D2FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <span class="logo-text">哈迪斯</span>
    </div>

    <div class="login-card">
      <h2 class="title">哈迪斯</h2>
      <p class="subtitle">Enterprise Testing Platform</p>

      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        class="login-form"
        autocomplete="off"
      >
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            :prefix-icon="User"
            class="custom-input"
            autocomplete="off"
            name="username"
          />
        </el-form-item>
        
        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            :prefix-icon="Lock"
            show-password
            class="custom-input"
            autocomplete="new-password"
            name="password"
          />
        </el-form-item>

        <el-button 
          :loading="loading" 
          type="primary" 
          class="login-btn" 
          @click="handleLogin"
        >
          登录
        </el-button>
        
        <div class="form-footer">
            <span class="forgot-pwd">忘记密码？</span>
            <div class="support-text">支持手机号 / 邮箱找回</div>
        </div>
      </el-form>
    </div>

    <div class="footer-copyright">
      © 2026 哈迪斯系统
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { User, Lock } from '@element-plus/icons-vue'
import { login } from '@/api/auth'
import { ElMessage } from 'element-plus'

const router = useRouter()
const loginFormRef = ref(null)
const loading = ref(false)

const loginForm = reactive({
  username: '',
  password: ''
})

const loginRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

const handleLogin = () => {
  if (!loginFormRef.value) return
  
  loginFormRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      login(loginForm)
        .then(() => {
          ElMessage.success('登录成功')
          router.push('/')
        })
        .catch((error) => {
          // 错误已经在 request.js 中处理了提示，或者这里也可以再次提示
          console.error(error)
        })
        .finally(() => {
          loading.value = false
        })
    }
  })
}
</script>

<style scoped lang="scss">
.login-container {
  min-height: 100vh;
  width: 100%;
  background-color: #0f1221; /* 深色背景 */
  background-image: radial-gradient(circle at 50% 50%, #1a1f35 0%, #0f1221 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  color: #fff;
  overflow: hidden;
}

.logo-container {
  position: absolute;
  top: 24px;
  left: 32px;
  display: flex;
  align-items: center;
  gap: 12px;
  
  .logo-text {
    font-size: 20px;
    font-weight: 600;
    color: #00D2FF;
    letter-spacing: 1px;
  }
}

.login-card {
  width: 400px;
  padding: 40px;
  background: rgba(43, 49, 78, 0.4);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.title {
  font-size: 32px;
  color: #53c5f2; /* 青蓝色 */
  margin-bottom: 8px;
  font-weight: 600;
  letter-spacing: 2px;
}

.subtitle {
  font-size: 14px;
  color: #7a8299;
  margin-bottom: 40px;
  font-weight: 400;
}

.login-form {
  .el-form-item {
    margin-bottom: 24px;
  }
}

/* 覆盖 Element Plus 输入框样式 */
:deep(.custom-input) {
  .el-input__wrapper {
    background-color: #24283b;
    box-shadow: none;
    border-radius: 8px;
    padding: 8px 12px;
    
    &.is-focus {
      box-shadow: 0 0 0 1px #409eff;
    }
  }
  
  .el-input__inner {
    color: #fff;
    &::placeholder {
      color: #5c6275;
    }
  }

  .el-input__prefix-inner {
    color: #5c6275;
  }
}

.login-btn {
  width: 100%;
  height: 48px;
  border-radius: 24px;
  font-size: 16px;
  font-weight: 600;
  background: linear-gradient(90deg, #4facfe 0%, #00f2fe 100%);
  border: none;
  margin-top: 10px;
  color: #000;
  
  &:hover {
    opacity: 0.9;
    background: linear-gradient(90deg, #4facfe 0%, #00f2fe 100%);
  }
}

.form-footer {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  
  .forgot-pwd {
    color: #6b7aff;
    font-size: 14px;
    cursor: pointer;
    &:hover {
      text-decoration: underline;
    }
  }
  
  .support-text {
    color: #5c6275;
    font-size: 12px;
  }
}

.footer-copyright {
  position: absolute;
  bottom: 24px;
  color: #4a5061;
  font-size: 12px;
}
</style>
