# LERMS · 登录页

> 高校实验室设备共享平台（LERMS）的前端登录页 —— 纯黑底、黑白玻璃质感、星空粒子 + 光带视频背景、编排式入场动效。
> **Vue 3 + Vite + Element Plus**，独立仓库，`npm run dev` 即可运行，不依赖后端。

![LERMS 登录页首屏（1440×900）](docs/login-hero.jpg)

*截图按 1440×900 抓取（2× 像素密度渲染后缩放），点击可看原图。*

---

## 一、这是什么

这是 LERMS 前端的**登录页**，也是整个系统给人的第一印象。它不是把 Element Plus 的表单往中间一摆，而是按「品牌首页 + 登录入口」合一的思路做的：

- **背景**：一层 1920×1080 的流体光带视频（静音、循环、`poster` 兜底），叠加一层手写的三层视差星尘 Canvas（1440×900 下约 16200 颗粒子）。
- **内容**：左上 Logo、中间四个模块胶囊、右上「立即登录」CTA；中部是徽标 + 两行标题 + 说明 + 登录行 + 四个演示账号快捷键；底部三栏是系统卖点。
- **动效**：整页元素按 0.08s → 1.44s 的节奏逐个入场，标题用遮罩上滑、徽标用 pop、表单用整行上浮；`prefers-reduced-motion` 下全部关闭并直接落到终态。
- **交互**：`点学生/教师/设备管理员/系统管理员` 一键填账号密码；密码可见切换；登录中按钮变「登录中…」；登录成功后在原位换成 `✓ 李欣 登录成功 · 退出登录`，不跳空白页。

### 登录流程

**① 填写账号密码**（演示账号一键填充，输入框聚焦描边提亮）

![填写账号密码](docs/login-typing.jpg)

**② 登录成功**：表单原位换成结果态，并弹出「欢迎回来，李欣」

![登录成功](docs/login-success.jpg)

<details>
<summary>移动端（390×844）</summary>

<img src="docs/login-mobile.jpg" width="320" alt="移动端登录页" />

窄屏下中部模块胶囊收起、登录行竖排、按钮拉满、底部卖点纵向排列。

</details>

---

## 二、技术栈

| 层 | 选型 |
|---|---|
| 框架 | Vue 3.5（`<script setup>`） |
| 构建 | Vite 6 |
| 组件库 | Element Plus 2.9（深色主题变量全量改写为黑白灰） |
| 状态 | Pinia（登录态与用户信息，落 `localStorage`） |
| 图形 | 原生 Canvas 2D（无第三方动画/粒子库） |
| 字体 | Inter（可变字重）+ Instrument Serif Italic，本地 `woff2` 预加载 |

---

## 三、快速开始

```bash
npm install
npm run dev       # http://localhost:5173
```

打包：

```bash
npm run build     # 产物在 dist/
npm run preview   # 本地预览打包结果
```

> 仓库里没有后端，登录走 `src/api/index.js` 的本地 mock（420ms 延迟 + 账号表）。
> 接真后端时把这个文件换成 `axios` 请求即可，页面与组件代码不用动。

### 演示账号（密码统一 `123456`）

| 账号 | 角色 | 登录后显示 |
|---|---|---|
| `student1` | 学生 | 李欣 |
| `teacher1` | 教师 | 谈浩 |
| `zhang` | 设备管理员 | 张工 |
| `admin` | 系统管理员 | 王管理员 |

也可以用任意账号 + 密码 `123456` 登录（按学生处理）；密码不对会提示「账号或密码错误」。

---

## 四、目录结构

```
.
├── docs/                  页面截图（README 用）
│   ├── login-hero.jpg     首屏
│   ├── login-typing.jpg   填写账号密码
│   ├── login-success.jpg  登录成功态
│   └── login-mobile.jpg   移动端
├── public/
│   ├── fonts/             Inter / Instrument Serif 本地字体
│   └── media/             hero.mp4（1920×1080 光带视频）+ 首帧 poster
├── src/
│   ├── api/index.js       演示用登录接口（mock）
│   ├── stores/user.js     登录态（Pinia + localStorage）
│   ├── styles.css         全站设计系统：黑白玻璃主题、Element Plus 变量覆盖
│   ├── views/Login.vue    登录页本体：模板 + 星尘/入场逻辑 + 全部样式
│   ├── App.vue
│   └── main.js
├── index.html
└── vite.config.js
```

页面代码集中在 `src/views/Login.vue`（约 1100 行，含 600 行样式），可以直接对照修改。

---

## 五、实现要点

**1. 三层视差星尘，单 Canvas，无依赖**
粒子分远/中/近三层（速度 4 / 10 / 22 px·s⁻¹），3% 的大颗粒单独用预渲染光晕贴图 `drawImage`，其余上万颗小粒子每帧写进一张 CSS 像素大小的 `ImageData`（按覆盖面积累加透明度），再一次性 `drawImage` 上屏。整帧只做一次 `putImageData` + 一次 `drawImage`，1440×900 能稳定 60fps；`devicePixelRatio` 上限取 2，高分屏不会把粒子数量翻四倍。

**2. 元素之间的“编排”而不是“堆动效”**
每个元素用 `--d` 自定义属性控制延迟，父级统一 `animation-fill-mode: both`；元素自己的 `animationend` 到达后加 `.is-in` 落定，避免父级 `filter/transform` 影响子元素。两帧后仍未跑起来的（被浏览器禁用或不支持）直接落到终态，不会卡在透明。

**3. Element Plus 的“去彩色化”**
登录页只用黑白灰，但组件库默认是蓝色主色。`styles.css` 把 `--el-color-primary` 及其 `light-3…light-9` 全部换成白色/白色透明度，标签、按钮、开关、输入框自动落在黑白谱上；`html.dark` 与暗色变量同层覆盖，全站一个文件生效。

**4. 输入行是“控件”，不是“两个框”**
账号/密码/登录按钮同一行、同高（`--hero-btn-h`），输入框用玻璃渐变 + 1px 内描边 + `backdrop-filter` 模糊，聚焦时描边提亮；窄屏（≤560px）自动竖排、按钮拉满。

**5. 登录成功不跳空页**
仓库只有登录页，所以成功后表单原位换成一行结果态（`✓ 李欣 登录成功` + `退出登录`），并弹 `ElMessage` 提示；退出后清空密码回到表单，方便反复演示。

**6. 适配与可访问性**
断点覆盖 901–1279 / ≥1600 / ≥1920 / ≥2560 与矮屏（高度 ≤850 / ≤720）；≤900 收起中部胶囊、底部卖点竖排。`prefers-reduced-motion: reduce` 时关闭全部动画并停在一帧；视频 `muted + playsinline + poster`，自动播放被拦截时自然退回首帧；`aria-hidden` 标记纯装饰的 Canvas/视频；页面卸载时暂停视频、释放解码器与画布显存。

---

## 六、说明

- 本仓库是 LERMS 项目的**前端登录页部分**（作者：王瑛淇），从完整项目中剥离出来单独展示；后端（Spring Boot）与其余页面不在本仓库。
- 为了能独立跑演示，登录接口换成了本地 mock，并补了一行登录成功态；视觉与交互与原页面一致。
- 背景光带视频与字体为项目素材；字体 Inter、Instrument Serif 遵循 SIL Open Font License。
- 截图方式：headless Chrome 通过 DevTools Protocol 以 2× 像素密度抓取，再缩放到 1440×900，保证文字边缘清晰。

---

<sub>如果这个页面给了你一点灵感，欢迎点个 ⭐。</sub>
