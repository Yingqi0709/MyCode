<template>
  <div class="lp">
    <!-- 背景 ①：粒子光带视频（100% 不透明、无遮罩） -->
    <video ref="video" class="hero-video" src="/media/hero.mp4" poster="/media/hero-poster.jpg"
           muted loop playsinline :preload="reduce ? 'none' : 'auto'" aria-hidden="true" />
    <!-- 背景 ②：三层视差星尘（单 canvas，叠在视频之上、内容之下） -->
    <canvas ref="dust" class="dust" aria-hidden="true" />

    <div class="page">
      <header class="hdr">
        <a class="logo appear appear--scale" style="--d: 0.08s" href="#" aria-label="LERMS"
           @click.prevent="focusUser">
          <svg class="logo-mark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <g transform="rotate(-30 12 12)">
              <circle cx="7.3" cy="3.2" r="1.45" />
              <rect x="5.5" y="4.7" width="3.6" height="14.6" rx="1.8" />
              <rect x="14.9" y="4.7" width="3.6" height="14.6" rx="1.8" />
              <circle cx="16.7" cy="20.8" r="1.45" />
            </g>
          </svg>
          <span>LERMS</span>
        </a>

        <nav class="nav" aria-label="系统模块">
          <span v-for="(n, i) in NAV" :key="n" class="pill appear"
                :class="i % 2 ? 'appear--soft' : 'appear--scale'" :style="{ '--d': 0.16 + i * 0.12 + 's' }">
            {{ n }}
          </span>
        </nav>

        <button class="btn btn-solid hdr-cta appear appear--scale" style="--d: 0.34s" type="button"
                @click="focusUser">
          立即登录
        </button>
      </header>

      <main class="hero">
        <div class="hero-copy">
          <span class="badge appear appear--pop" style="--d: 0.22s">
            <svg class="badge-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.6C12.55 2.6 12.88 3.15 13.08 4.7c.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22C11.12 3.15 11.45 2.6 12 2.6Z" />
            </svg>
            高校实验室设备共享平台
          </span>

          <h1 class="h1">
            <span class="headline-line">
              <span class="line appear appear--mask" style="--d: 0.42s">让每一台设备</span>
            </span>
            <span class="headline-line">
              <span class="line appear appear--mask" style="--d: 0.62s"><em>都排得上队</em></span>
            </span>
          </h1>

          <p class="lede appear appear--soft" style="--d: 0.82s; animation-duration: 1.25s">
            选时段、挑设备、审批签到，一条链路跑完 —— 谁在用、用了多久、哪台闲置，全都看得见。
          </p>

          <!-- 登录行：放在参考稿"两个按钮"那一行的位置，文字才能落在光带下方的暗区 -->
          <el-form v-if="!logged" ref="formRef" class="login appear appear--btn" style="--d: 0.96s"
                   :model="form" :rules="rules" @submit.prevent>
            <el-form-item prop="username">
              <el-input ref="userRef" v-model="form.username" size="large" placeholder="账号"
                        :prefix-icon="User" @keyup.enter="submit" />
            </el-form-item>
            <el-form-item prop="password">
              <el-input v-model="form.password" type="password" size="large" show-password
                        placeholder="密码" :prefix-icon="Lock" @keyup.enter="submit" />
            </el-form-item>
            <button class="btn btn-solid btn-login" type="button" :disabled="loading" @click="submit">
              <span v-if="!loading">登 录</span>
              <span v-else>登录中…</span>
            </button>
          </el-form>

          <!-- 登录成功：表单在原地换成一行结果，点「退出登录」可重新演示 -->
          <div v-else class="done appear appear--btn" style="--d: 0.12s">
            <svg class="done-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                 stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9.2" opacity="0.5" />
              <path d="M7.5 12.3l3 3 6-6.2" />
            </svg>
            <span class="done-text"><strong>{{ who }}</strong> 登录成功</span>
            <button class="btn btn-ghost" type="button" @click="logoutDemo">退出登录</button>
          </div>

          <div v-if="!logged" class="demo appear appear--side" style="--d: 1.1s">
            <button v-for="a in accounts" :key="a.u" type="button" class="btn btn-ghost demo-chip"
                    @click="fill(a)">
              {{ a.label }}
            </button>
          </div>
        </div>
      </main>

      <footer class="stats">
        <div class="stat appear appear--stat" style="--d: 1.12s">
          <svg class="stat-icon" viewBox="0 0 24 24" aria-hidden="true">
            <defs>
              <linearGradient id="pg1" x1="3" y1="2" x2="14" y2="22" gradientUnits="userSpaceOnUse">
                <stop stop-color="#ffffff" stop-opacity="0.38" />
                <stop offset="1" stop-color="#3a3a3a" stop-opacity="0.62" />
              </linearGradient>
              <linearGradient id="pg2" x1="14" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop stop-color="#3a3a3a" stop-opacity="0.38" />
                <stop offset="1" stop-color="#ffffff" stop-opacity="0.62" />
              </linearGradient>
            </defs>
            <rect x="3.4" y="2.6" width="7.2" height="18.8" rx="3.6" fill="url(#pg1)" />
            <rect x="13.4" y="2.6" width="7.2" height="18.8" rx="3.6" fill="url(#pg2)" />
            <rect x="9.2" y="10.9" width="5.6" height="2.2" rx="1.1" fill="#4a4a4a" />
          </svg>
          30 台设备 · 统一台账
        </div>

        <div class="stat appear appear--stat" style="--d: 1.28s">
          <svg class="stat-icon" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2.4" y="2.4" width="19.2" height="19.2" rx="6.2" fill="#ffffff" />
            <g stroke="#111" stroke-width="1.85" stroke-linecap="round" fill="none">
              <path d="M12 7.1v7.4" />
              <path d="M8.15 12.35 12 16.2l3.85-3.85" />
            </g>
          </svg>
          预约冲突检测 · 0 重复占用
        </div>

        <div class="stat appear appear--stat" style="--d: 1.44s">
          <svg class="stat-icon stat-icon-wide" viewBox="0 0 40 22" aria-hidden="true">
            <circle cx="10.2" cy="11" r="9.2" fill="#2b2b2b" />
            <ellipse cx="10.2" cy="12.1" rx="4.15" ry="3.7" fill="#f4f4f4" />
            <path d="M6.9 7.6 5.6 5.1l3.4 1.1Z" fill="#f4f4f4" />
            <path d="M13.5 7.6 14.8 5.1l-3.4 1.1Z" fill="#f4f4f4" />
            <circle cx="8.7" cy="11.7" r="0.7" fill="#1a1a1a" />
            <circle cx="11.7" cy="11.7" r="0.7" fill="#1a1a1a" />
            <circle cx="20.2" cy="11" r="9.2" fill="#ffffff" />
            <circle cx="18" cy="9.9" r="1.7" fill="#111" />
            <circle cx="22.4" cy="9.9" r="1.7" fill="#111" />
            <ellipse cx="20.2" cy="12.4" rx="1.5" ry="1.1" fill="#111" />
            <path d="M17.6 15.1c1.7 1.5 3.5 1.5 5.2 0" stroke="#111" stroke-width="1.2"
                  fill="none" stroke-linecap="round" />
            <circle cx="30.2" cy="11" r="9.2" fill="#f26b1d" />
            <text x="30.2" y="15.1" font-size="12.5" font-weight="700" fill="#fff"
                  text-anchor="middle" font-family="Inter, system-ui, sans-serif">e</text>
          </svg>
          4 类角色 · 数据可见范围隔离
        </div>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { Lock, User } from '@element-plus/icons-vue'
import { login } from '@/api'
import { useUserStore } from '@/stores/user'

const store = useUserStore()

const formRef = ref()
const userRef = ref()
const loading = ref(false)
const logged = ref(false)
const form = ref({ username: '', password: '' })
const who = computed(() => store.info?.realName || form.value.username)
const rules = {
  username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

const accounts = [
  { label: '学生', u: 'student1' },
  { label: '教师', u: 'teacher1' },
  { label: '设备管理员', u: 'zhang' },
  { label: '系统管理员', u: 'admin' }
]

// 顶栏中间的四个模块胶囊：只做展示，不跳转
const NAV = ['设备预约', '审批流转', '信用管理', '数据看板']

function fill(a) {
  form.value.username = a.u
  form.value.password = '123456'
}

function focusUser() {
  userRef.value?.focus()
}

async function submit() {
  const ok = await formRef.value.validate().catch(() => false)
  if (!ok) return
  loading.value = true
  try {
    const data = await login(form.value)
    store.setLogin(data)
    logged.value = true
    ElMessage.success('欢迎回来，' + (data.realName || data.username))
  } catch (e) {
    ElMessage.error(e?.message || '登录失败，请稍后重试')
  } finally {
    loading.value = false
  }
}

/** 退出登录：回到表单态，清掉密码和校验痕迹，方便反复演示 */
function logoutDemo() {
  store.logout()
  logged.value = false
  form.value.password = ''
  formRef.value?.clearValidate()
}

/** 入场动画：各自 animationend 后落定；两帧后仍没跑起来（被禁用/不支持）就直接显示 */
function settleEntrance(signal) {
  const els = document.querySelectorAll('.lp .appear')
  els.forEach((el) => {
    // 子元素（徽标星、斜体字）的 animationend 会冒泡上来，只认自己的
    el.addEventListener('animationend', (e) => {
      if (e.target === el) el.classList.add('is-in')
    }, { signal })
  })
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      els.forEach((el) => {
        const live = el.getAnimations?.().some((a) => a.playState === 'running' || a.playState === 'finished')
        if (!live) el.classList.add('is-in')
      })
    })
  )
}

const video = ref()
const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function playVideo() {
  const v = video.value
  if (!v || reduce || document.hidden) return
  v.play().catch(() => {}) // 被浏览器拦截时停在 poster 上，不报错
}

/* ---------- 三层视差星尘（单 Canvas 2D，无依赖） ----------
   小粒子数量上万，逐个 drawImage 在 2x 屏上只有 ~30fps；
   这里改为写进一张 CSS 像素大小的 ImageData（按面积覆盖累加透明度），每帧一次上屏。
   只有约 3% 的大颗粒用预渲染光晕贴图 drawImage。 */
const dust = ref()

// 远层最多/最小/最暗/最慢，近层最少/最大/最亮/最快
// blur > 1：足迹放大、峰值只按边长压低（总亮度反而增加），近层因此更大更亮，带一点失焦感
const LAYERS = [
  { share: 0.6, speed: 4, size: [0.5, 1.1], alpha: [0.12, 0.55], sway: 3, blur: 1 },
  { share: 0.3, speed: 10, size: [0.9, 1.7], alpha: [0.3, 0.8], sway: 6, blur: 1 },
  { share: 0.1, speed: 22, size: [1.4, 2.2], alpha: [0.5, 0.9], sway: 10, blur: 1.25 }
]
const BIG = { ratio: 0.03, size: [3, 5], alpha: [0.35, 0.85], k: 5 } // k = 贴图尺寸 / 粒子直径
const AREA_PER_PART = 80 // 每 80 px² 一颗：1440×900 ≈ 16200 颗，小屏按面积等密度缩减
const MAX_PARTS = 32000

let ctx = null
let w = 0
let h = 0
let raf = 0
let last = 0
let clock = 0
let resizeTimer = 0
let glow = null // 大颗粒光晕贴图
let off = null // 小粒子缓冲画布（CSS 像素）
let offCtx = null
let img = null
let u32 = null // 同一块缓冲的 32 位视图，每帧一次 fill 清屏
let ac = null // 统一管理事件监听，卸载时一次 abort
let P = null
let nSmall = 0
let nAll = 0

const rand = (a, b) => a + Math.random() * (b - a)

function makeGlow(px) {
  const c = document.createElement('canvas')
  c.width = c.height = px
  const g = c.getContext('2d')
  const r = px / 2
  const grd = g.createRadialGradient(r, r, 0, r, r, r)
  for (const [o, a] of [[0, 1], [0.1, 0.95], [0.2, 0.45], [0.42, 0.12], [0.7, 0.03], [1, 0]]) {
    grd.addColorStop(o, `rgba(255,255,255,${a})`)
  }
  g.fillStyle = grd
  g.fillRect(0, 0, px, px)
  return c
}

function spawn(i, size, alpha, speed, sway) {
  const ang = rand(-0.12, 0.45) // 0 = 正上方，整体偏向右上
  const v = speed * rand(0.75, 1.25)
  P.x[i] = Math.random() * w
  P.y[i] = Math.random() * h
  P.vx[i] = Math.sin(ang) * v
  P.vy[i] = -Math.cos(ang) * v
  P.s[i] = rand(size[0], size[1])
  P.a[i] = rand(alpha[0], alpha[1])
  P.ph[i] = Math.random() * Math.PI * 2
  P.tw[i] = rand(0.6, 2.4) // 闪烁角速度 rad/s
  P.amp[i] = sway * rand(0.5, 1.5) // 横向摆动幅度 px
  P.sf[i] = rand(0.2, 0.6) // 横向摆动角速度 rad/s
}

function seedParticles(dpr) {
  nAll = Math.min(MAX_PARTS, Math.round((w * h) / AREA_PER_PART))
  const nBig = Math.round(nAll * BIG.ratio)
  nSmall = nAll - nBig
  const counts = LAYERS.map((L) => Math.round(nSmall * L.share))
  counts[0] += nSmall - counts.reduce((s, c) => s + c, 0)

  P = {}
  for (const key of ['x', 'y', 'vx', 'vy', 's', 'k', 'a', 'ph', 'tw', 'amp', 'sf']) P[key] = new Float32Array(nAll)
  let i = 0
  LAYERS.forEach((L, li) => {
    for (const end = i + counts[li]; i < end; i++) {
      spawn(i, L.size, L.alpha, L.speed, L.sway)
      // 小粒子：s 改存"足迹边长"，k 为峰值系数。亚像素粒子至少铺满 1px，用亮度折算面积
      const d = P.s[i]
      P.s[i] = Math.max(1, d) * L.blur
      P.k[i] = Math.min(1, d) / L.blur
    }
  })
  for (; i < nAll; i++) {
    const L = LAYERS[Math.random() < 0.6 ? 1 : 2]
    spawn(i, BIG.size, BIG.alpha, L.speed, L.sway)
  }

  console.info(
    `[Login] 星尘粒子 ${nAll} 颗（远 ${counts[0]} / 中 ${counts[1]} / 近 ${counts[2]} / 大颗粒 ${nBig}），` +
      `画布 ${w}×${h} @${dpr}x`
  )
}

/** 推进位置：越界后从对侧滑回（余量 = 粒子尺寸，横向再加摆幅，不会闪现） */
function step(dt) {
  const { x, y, vx, vy, s, amp } = P
  for (let i = 0; i < nAll; i++) {
    const m = i < nSmall ? 4 : s[i] * BIG.k
    const mx = m + amp[i]
    let px = x[i] + vx[i] * dt
    let py = y[i] + vy[i] * dt
    if (py < -m) py += h + 2 * m
    else if (py > h + m) py -= h + 2 * m
    if (px < -mx) px += w + 2 * mx
    else if (px > w + mx) px -= w + 2 * mx
    x[i] = px
    y[i] = py
  }
}

/** 小粒子：按面积覆盖把透明度累加进 ImageData。坐标是连续的小数，移动时不会逐像素跳动 */
function paintSmall() {
  u32.fill(0x00ffffff) // 白色、透明度 0（小端序 RGBA）
  const d = img.data
  const { x, y, s, k, a, ph, tw, amp, sf } = P
  const t = clock
  for (let i = 0; i < nSmall; i++) {
    const al = a[i] * (0.55 + 0.45 * Math.sin(t * tw[i] + ph[i]))
    if (al < 0.02) continue
    const f = s[i]
    const peak = al * k[i] * 255
    const x0 = x[i] + amp[i] * Math.sin(t * sf[i] + ph[i]) - f / 2
    const y0 = y[i] - f / 2
    const x1 = x0 + f
    const y1 = y0 + f
    const px0 = Math.max(0, Math.floor(x0))
    const px1 = Math.min(w - 1, Math.floor(x1))
    const py1 = Math.min(h - 1, Math.floor(y1))
    for (let py = Math.max(0, Math.floor(y0)); py <= py1; py++) {
      const cy = Math.min(py + 1, y1) - Math.max(py, y0)
      if (cy <= 0) continue
      const row = py * w
      for (let px = px0; px <= px1; px++) {
        const cx = Math.min(px + 1, x1) - Math.max(px, x0)
        if (cx > 0) d[((row + px) << 2) + 3] += cx * cy * peak // Uint8ClampedArray 自动截断到 255
      }
    }
  }
  offCtx.putImageData(img, 0, 0)
}

/** 大颗粒：预渲染光晕贴图，每颗一次 drawImage */
function paintBig() {
  const { x, y, s, a, ph, tw, amp, sf } = P
  const t = clock
  for (let i = nSmall; i < nAll; i++) {
    const al = a[i] * (0.55 + 0.45 * Math.sin(t * tw[i] + ph[i]))
    if (al < 0.02) continue
    const size = s[i] * BIG.k
    ctx.globalAlpha = al
    ctx.drawImage(glow, x[i] + amp[i] * Math.sin(t * sf[i] + ph[i]) - size / 2, y[i] - size / 2, size, size)
  }
  ctx.globalAlpha = 1
}

function render() {
  ctx.clearRect(0, 0, w, h)
  paintSmall()
  ctx.drawImage(off, 0, 0, w, h)
  ctx.globalCompositeOperation = 'lighter'
  paintBig()
  ctx.globalCompositeOperation = 'source-over'
}

function frame(now) {
  const dt = last ? Math.min(0.05, (now - last) / 1000) : 0 // 卡顿时限制步长，避免粒子跳跃
  last = now
  clock += dt
  step(dt)
  render()
  raf = requestAnimationFrame(frame)
}

function start() {
  if (reduce || raf || document.hidden || !ctx) return
  last = 0
  raf = requestAnimationFrame(frame)
}

function stop() {
  cancelAnimationFrame(raf)
  raf = 0
}

function setup() {
  const c = dust.value
  if (!c) return
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  w = Math.max(1, Math.round(c.clientWidth))
  h = Math.max(1, Math.round(c.clientHeight))
  c.width = Math.round(w * dpr)
  c.height = Math.round(h * dpr)
  ctx = c.getContext('2d') // 透明画布：下面是视频
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  // 小粒子缓冲按 CSS 像素分配；高分屏上由 drawImage 双线性放大，自带一点柔焦
  off = off || document.createElement('canvas')
  off.width = w
  off.height = h
  offCtx = off.getContext('2d')
  img = offCtx.createImageData(w, h)
  u32 = new Uint32Array(img.data.buffer)
  seedParticles(dpr)
  render() // 先出一帧；减少动态效果时就停在这一帧
}

function onResize() {
  clearTimeout(resizeTimer)
  resizeTimer = setTimeout(() => {
    stop()
    setup()
    start()
  }, 150)
}

function onVisibility() {
  if (document.hidden) {
    stop()
    video.value?.pause()
  } else {
    start()
    playVideo()
  }
}

onMounted(() => {
  ac = new AbortController()
  const { signal } = ac
  settleEntrance(signal)
  glow = makeGlow(64)
  setup()
  start()
  playVideo()
  window.addEventListener('resize', onResize, { signal })
  document.addEventListener('visibilitychange', onVisibility, { signal })
})

onBeforeUnmount(() => {
  stop()
  clearTimeout(resizeTimer)
  ac?.abort() // 一次移除 resize / visibilitychange / animationend 监听
  const v = video.value
  if (v) {
    v.pause()
    v.removeAttribute('src')
    v.load() // 释放解码器
  }
  // 释放画布显存
  for (const c of [dust.value, off, glow]) {
    if (c) c.width = c.height = 0
  }
  ctx = offCtx = img = u32 = P = off = glow = null
})
</script>

<style scoped>
.lp {
  --stat: #d8d8d8;
  --logo: 15.5px;
  --logo-mark: 22px;
  --nav: 14px;
  --nav-h: 40px;
  --nav-pad: 18px;
  --btn: 13.5px;
  --btn-h: 40px;
  --hero-btn-h: 42px;
  --h1: 48px;
  --lede: 15.5px;
  --badge: 12.5px;
  --stat-size: 13.5px;
  --icon: 20px;
  --header-y: 22px;
  --header-x: 40px;
  --stats-x: 72px;
  --stats-y: 36px;
  --hero-gap: 85px;
  --copy-max: 860px;
  --lede-max: 470px;
  --badge-mb: 22px;
  --lede-mt: 18px;
  --actions-mt: 26px;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);

  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  background: #000;
  color: #fff;
  font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC',
    'Microsoft YaHei', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  overflow-x: hidden;
}

.hero-video {
  position: fixed;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: #000;
  pointer-events: none;
}

.dust {
  position: fixed;
  inset: 0;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.page {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
  min-height: 100dvh;
}

.hdr {
  position: relative;
  z-index: 50;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: var(--header-y) var(--header-x) 10px;
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  justify-self: start;
  font-size: var(--logo);
  font-weight: 600;
  letter-spacing: -0.03em;
  color: #fff;
  text-decoration: none;
}

.logo-mark {
  width: var(--logo-mark);
  height: var(--logo-mark);
}

.nav {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-self: center;
}

/* 液态金属胶囊 */
.pill {
  position: relative;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  height: var(--nav-h);
  padding: 0 var(--nav-pad);
  border-radius: 7px;
  border: 1px solid rgba(198, 198, 198, 0.55);
  background: linear-gradient(105deg, #050505 0%, #2a2a2a 48%, #4a4a4a 100%);
  color: #f3f3f3;
  font-size: var(--nav);
  font-weight: 400;
  letter-spacing: -0.01em;
  white-space: nowrap;
  transition: background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
}

.pill::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(115deg, transparent 30%, rgba(255, 255, 255, 0.16) 50%, transparent 70%);
  transform: translateX(-120%);
  transition: transform 0.6s ease;
  pointer-events: none;
}

.pill:hover {
  border-color: rgba(235, 235, 235, 0.9);
  background: linear-gradient(105deg, #111 0%, #3a3a3a 45%, #6a6a6a 100%);
  box-shadow: 0 0 18px rgba(200, 210, 230, 0.18);
}

.pill:hover::before {
  transform: translateX(120%);
}

.hdr-cta {
  justify-self: end;
}

.btn {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: var(--btn-h);
  padding: 0 16px;
  border-radius: 6px;
  font-family: inherit;
  font-size: var(--btn);
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease, color 0.35s ease,
    filter 0.35s ease;
}

.btn::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(115deg, transparent 20%, rgba(255, 255, 255, 0.45) 48%, transparent 76%);
  transform: translateX(-130%);
  transition: transform 0.65s ease;
  pointer-events: none;
}

.btn:hover::after {
  transform: translateX(130%);
}

.btn:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.7);
  outline-offset: 2px;
}

.btn-solid {
  background: linear-gradient(180deg, #ffffff 0%, #e7e7e7 48%, #cfcfcf 100%);
  color: #111;
  border: 1px solid #fff;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.95);
}

.btn-solid:hover {
  background: linear-gradient(180deg, #ffffff 0%, #f3f6ff 42%, #d5def2 100%);
  border-color: #f2f6ff;
  box-shadow: inset 0 1px 0 #fff, 0 0 22px rgba(186, 208, 255, 0.35), 0 8px 18px rgba(255, 255, 255, 0.12);
}

.btn-solid:disabled {
  opacity: 0.75;
  cursor: default;
}

.btn-ghost {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(0, 0, 0, 0.45) 50%, rgba(160, 175, 200, 0.08));
  color: #fff;
  border: 1px solid rgba(198, 198, 198, 0.45);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
}

.btn-ghost:hover {
  background: linear-gradient(135deg, rgba(210, 225, 255, 0.18), rgba(0, 0, 0, 0.35) 48%, rgba(180, 195, 220, 0.16));
  border-color: rgba(220, 230, 255, 0.75);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 0 20px rgba(170, 200, 255, 0.22);
}

.hero {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 8px 24px var(--hero-gap);
  min-height: 0;
}

.hero-copy {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
  max-width: var(--copy-max);
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: var(--badge-mb);
  padding: 9px 15px;
  border: 0;
  border-radius: 5px;
  background: linear-gradient(90deg, #7d7d7d 0%, #2a2a2a 52%, #0a0a0a 100%);
  color: #f2f2f2;
  font-size: var(--badge);
  font-weight: 400;
  letter-spacing: -0.01em;
}

.badge-star {
  width: 18px;
  height: 20px;
  flex: 0 0 auto;
  filter: drop-shadow(0 0 3px rgba(255, 255, 255, 0.45));
  animation: in-star 0.9s ease-out 0.28s both;
}

/* 中文标题：字距比英文稿收得少一些，避免方块字挤在一起 */
.h1 {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0;
  font-size: var(--h1);
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.12;
  color: #fff;
}

.headline-line {
  display: block;
  overflow: hidden;
  padding: 0.06em 0.15em 0.14em;
}

.line {
  display: block;
}

/* 对应英文稿的衬线斜体：中文用宋体、不加斜（浏览器合成的中文斜体很难看） */
.h1 em {
  font-family: 'Instrument Serif', 'Songti SC', 'Noto Serif SC', 'Source Han Serif SC', STSong, SimSun, serif;
  font-style: normal;
  font-weight: 400;
  font-size: 1.08em;
  letter-spacing: -0.03em;
  color: #9a9a9a;
  animation: in-em 1.2s var(--ease-out) 0.72s both;
}

.lede {
  max-width: var(--lede-max);
  margin: var(--lede-mt) 0 0;
  color: #9a9a9a;
  font-size: var(--lede);
  font-weight: 400;
  line-height: 1.55;
  letter-spacing: -0.015em;
}

/* 登录成功态：和登录行同一位置、同一高度，切换时页面不跳动 */
.done {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: var(--hero-btn-h);
  margin-top: var(--actions-mt);
}

.done-ic {
  width: 24px;
  height: 24px;
  flex: 0 0 auto;
  color: #fff;
  filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.45));
}

.done-text {
  color: #b8b8b8;
  font-size: var(--lede);
  letter-spacing: -0.015em;
}

.done-text strong {
  color: #fff;
  font-weight: 500;
}

.login {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 10px;
  margin-top: var(--actions-mt);
}

.login :deep(.el-form-item) {
  margin: 0;
}

.login :deep(.el-form-item__content) {
  line-height: normal;
}

.login :deep(.el-input) {
  width: 200px;
  --el-input-height: var(--hero-btn-h);
}

.login :deep(.el-input__wrapper) {
  height: var(--hero-btn-h);
  padding: 0 14px;
  border-radius: 6px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(0, 0, 0, 0.5) 46%, rgba(150, 170, 200, 0.1));
  box-shadow: inset 0 0 0 1px rgba(198, 198, 198, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: box-shadow 0.35s ease, background 0.35s ease;
}

.login :deep(.el-input__wrapper:hover) {
  box-shadow: inset 0 0 0 1px rgba(220, 230, 255, 0.8), 0 0 24px rgba(170, 200, 255, 0.28);
}

.login :deep(.el-input__wrapper.is-focus) {
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.9), 0 0 0 3px rgba(255, 255, 255, 0.08),
    0 0 24px rgba(170, 200, 255, 0.28);
}

.login :deep(.is-error .el-input__wrapper) {
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.95), 0 0 0 3px rgba(255, 255, 255, 0.12);
}

.login :deep(.el-input__inner) {
  color: #fff;
  font-size: 14px;
}

/* 盖住浏览器自动填充时的浅色底 */
.login :deep(.el-input__inner:-webkit-autofill) {
  -webkit-text-fill-color: #fff;
  transition: background-color 9999s ease-out 0s;
}

.login :deep(.el-input__inner::placeholder) {
  color: #8a8a8a;
}

.login :deep(.el-input__prefix),
.login :deep(.el-input__suffix) {
  color: #9a9a9a;
}

.login :deep(.el-form-item__error) {
  padding-top: 4px;
  color: #ffffff;
  font-size: 11.5px;
  text-align: left;
}

.btn-login {
  height: var(--hero-btn-h);
  min-width: 96px;
  padding: 0 22px;
}

.btn-solid.btn-login:hover {
  box-shadow: inset 0 1px 0 #fff, 0 0 26px rgba(186, 208, 255, 0.4), 0 8px 18px rgba(255, 255, 255, 0.14);
}

/* 演示账号快捷填充 */
.demo {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 22px;
}

.demo-chip {
  height: 30px;
  padding: 0 12px;
  font-size: 12.5px;
  font-weight: 400;
  color: #d8d8d8;
}

.stats {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 0 var(--stats-x) var(--stats-y);
  padding-bottom: max(var(--stats-y), env(safe-area-inset-bottom));
  color: var(--stat);
}

.stat {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  font-size: var(--stat-size);
  letter-spacing: -0.015em;
  white-space: nowrap;
}

.stat-icon {
  width: var(--icon);
  height: var(--icon);
  color: #e8e8e8;
  flex: 0 0 auto;
}

.stat-icon-wide {
  width: var(--wide-w, 38px);
  height: var(--wide-h, 21px);
}

.appear {
  opacity: 1;
  animation-duration: 1.05s;
  animation-fill-mode: both;
  animation-timing-function: var(--ease-out);
  animation-delay: var(--d, 0.08s);
}

.appear--scale { animation-name: in-scale; }
.appear--soft { animation-name: in-soft; }
.appear--mask { animation-name: in-mask; }
.appear--pop { animation-name: in-pop; }
.appear--btn { animation-name: in-btn; }
.appear--side { animation-name: in-side; }
.appear--stat { animation-name: in-stat; }

.is-in {
  animation: none;
  opacity: 1;
  transform: none;
  clip-path: none;
  filter: none;
}

@keyframes in-scale {
  from { opacity: 0; transform: scale(0.84); }
}

@keyframes in-soft {
  from { opacity: 0; transform: translateY(14px); }
}

@keyframes in-mask {
  from { opacity: 0; transform: translateY(40%); }
}

@keyframes in-pop {
  0% { opacity: 0; transform: scale(0.9); }
  70% { opacity: 1; transform: scale(1.03); }
  100% { opacity: 1; transform: scale(1); }
}

@keyframes in-btn {
  from { opacity: 0; transform: translateY(18px) scale(0.94); }
}

@keyframes in-side {
  from { opacity: 0; transform: translateX(22px); }
}

@keyframes in-stat {
  from { opacity: 0; transform: translateY(20px); }
}

@keyframes in-star {
  0% { transform: scale(0.2) rotate(-50deg); }
  65% { transform: scale(1.2) rotate(8deg); }
  100% { transform: scale(1) rotate(0); }
}

@keyframes in-em {
  from { opacity: 0.35; filter: blur(4px); }
  to { opacity: 1; filter: blur(0); }
}

@media (min-width: 1280px) and (max-width: 1599px) {
  .lp { --h1: 54px; --lede: 16px; --header-x: 48px; --stats-x: 80px; --copy-max: 900px; }
}

@media (min-width: 1600px) {
  .lp {
    --logo: 17px; --logo-mark: 24px; --nav: 15px; --nav-h: 44px; --nav-pad: 20px;
    --btn: 15px; --btn-h: 44px; --hero-btn-h: 48px; --h1: 64px; --lede: 18px; --badge: 13.5px;
    --stat-size: 15px; --icon: 22px; --wide-w: 45px; --wide-h: 24px;
    --header-y: 28px; --header-x: 64px; --stats-x: 96px; --stats-y: 44px;
    --copy-max: 980px; --lede-max: 540px; --badge-mb: 26px; --lede-mt: 22px; --actions-mt: 30px;
  }
  .login { gap: 12px; }
  .login :deep(.el-input) { width: 230px; }
}

@media (min-width: 1920px) {
  .lp {
    --logo: 18px; --logo-mark: 26px; --nav: 16px; --nav-h: 48px; --nav-pad: 22px;
    --btn: 16px; --btn-h: 48px; --hero-btn-h: 52px; --h1: 76px; --lede: 20px; --badge: 14.5px;
    --stat-size: 16px; --wide-w: 48px; --wide-h: 26px;
    --header-y: 32px; --header-x: 80px; --stats-x: 120px; --stats-y: 52px;
    --copy-max: 1120px; --lede-max: 620px;
  }
  .nav { gap: 10px; }
  .hdr-cta { padding: 0 22px; }
  .badge { padding: 10px 15px; }
  .login :deep(.el-input) { width: 260px; }
}

@media (min-width: 2560px) {
  .lp { --h1: 88px; --lede: 22px; --header-x: 120px; --stats-x: 160px; --copy-max: 1280px; --lede-max: 680px; }
}

@media (min-width: 901px) and (max-width: 1279px) {
  .lp {
    --logo: 15px; --nav: 13px; --nav-h: 36px; --nav-pad: 14px; --btn: 13px; --btn-h: 38px;
    --hero-btn-h: 40px; --h1: 42px; --lede: 15px; --badge: 12px; --stat-size: 12.5px;
    --header-y: 16px; --header-x: 28px; --stats-x: 36px; --stats-y: 28px; --hero-gap: 64px;
    --copy-max: 760px; --lede-max: 440px; --badge-mb: 16px; --lede-mt: 14px; --actions-mt: 20px;
  }
}

/* 矮屏：压缩纵向留白，保证一屏放下 */
@media (min-width: 901px) and (max-height: 850px) {
  .lp {
    --header-y: 14px; --stats-y: 24px; --hero-gap: 48px; --h1: 40px;
    --badge-mb: 12px; --lede-mt: 12px; --actions-mt: 16px;
  }
  .demo { margin-top: 16px; }
}

@media (min-width: 901px) and (max-height: 720px) {
  .lp {
    --h1: 34px; --lede: 14px; --hero-gap: 32px; --stats-y: 18px;
    --nav-h: 30px; --btn-h: 34px; --hero-btn-h: 36px; --badge-mb: 8px;
  }
}

/* 手机：模块胶囊只是展示，直接收起，不做汉堡菜单 */
@media (max-width: 900px) {
  .lp {
    --logo: 16px; --btn: 15px; --btn-h: 46px; --hero-btn-h: 48px; --h1: 36px; --lede: 16.5px;
    --badge: 13.5px; --stat-size: 15px; --header-y: 16px; --header-x: 18px;
    --stats-x: 20px; --stats-y: 28px; --hero-gap: 36px; --copy-max: 100%; --lede-max: 100%;
  }
  .hdr {
    grid-template-columns: 1fr auto;
    gap: 8px;
    padding-top: max(var(--header-y), env(safe-area-inset-top));
  }
  .nav { display: none; }
  .hero { padding: 20px 20px 64px; }
  .stats {
    flex-direction: column;
    justify-content: center;
    gap: 16px;
    text-align: center;
  }
  .stat { white-space: normal; }
}

@media (max-width: 560px) {
  .lp { --h1: 34px; --lede: 16px; --header-x: 16px; }
  .done { flex-wrap: wrap; }
  .login {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    gap: 14px;
  }
  .login :deep(.el-input) { width: 100%; }
  .btn-login { width: 100%; }
}

@media (prefers-reduced-motion: reduce) {
  .lp :deep(*),
  .lp :deep(*::before),
  .lp :deep(*::after) {
    transition: none !important;
    animation: none !important;
  }
  .appear,
  .h1 em,
  .badge-star {
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
    filter: none !important;
  }
}
</style>
