# Sakura · 樱花 — Komari 监控主题

<p align="center">
  <img src="https://img.cnmbyd.xyz/sakura-preview.jpg" alt="Sakura Theme Preview" width="100%" />
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-AGPL--3.0-blue?style=flat-square" alt="AGPL-3.0 License" /></a>
  <a href="https://github.com/komari-monitor/komari"><img src="https://img.shields.io/badge/Komari-Theme-0a0e14?style=flat-square" alt="Komari Theme" /></a>
</p>

**Sakura（樱花）** 是一款为 [Komari Monitor](https://github.com/komari-monitor/komari) 打造的沉浸式监控前端主题：ACG 随机壁纸打底，樱花瓣随风飘落，雨天有雨丝动画，背景音乐是 ACG 纯音乐钢琴。

---

## 核心特性

- **ACG 随机壁纸**：默认接入 ACG 图片 API，晴天 / 雨天场景每次打开随机换图，加载超时放宽至 20 秒，也可在后台换成任意自定义图片直链。
- **樱花瓣飘落动画**：Canvas 绘制的粉色花瓣带正弦摆动、翻面与远近层次，还有阵风感；右下角「🌸 樱花」按钮一键开关，状态保存在浏览器。
- **雨滴动画与天气切换**：三层风向雨丝 Canvas 动画，底栏可切换晴 / 雨场景，节点离线时自动转雨。
- **ACG 纯音乐 BGM**：默认关闭、打开页面不自动播放，手动点击才播；歌单为动漫钢琴纯音乐，支持切歌、随机与音量调节，后台可自定义多行歌单。
- **底栏导航**：直接跳到概览、地图、流量和服务器，随滚动高亮当前章节；手机端点「音乐」切歌调音量，点「更多」切换语言、天气或登录。
- **交互式点阵世界地图**：基于 Natural Earth 陆地掩码与海岸线矢量绘制，多节点国家自动聚合，点击平滑放大展开单节点，面板至节点连线与侧边快速摘要卡片。
- **全球离线地名库**：简繁中文界面按节点地区加载译名，覆盖 226 个国家和地区，另补常见机房城镇与南极科考站；地图、卡片和详情共用译名，搜索支持原名。
- **多层级精准定位**：`自定义坐标 JSON / 标签 loc:lat,lng` → `公网 IP 机房城市查询（30 天缓存，多接口容灾）` → `内置中英文城市与机房代号离线词库` → `国家近似位置`。
- **真实可用率计算**：批量拉取历史指标计算 30 天与 24 小时可用率及每日停机时长，旧版 Komari 自动回退兼容。
- **交互式吞吐山脊**：第二章「流量」展示全站近 30 分钟收发速率，悬停或触控滑动查看精确时间与速率。
- **服务器总览**：分组标签、关键词搜索、状态筛选、前台即时排序（A–Z / CPU / 内存 / 吞吐）、卡片 / 列表视图切换；卡片可显示电信 / 联通 / 移动三网延迟与丢包率。
- **完整详情抽屉**：点击节点滑出详情，含 OS 徽标、实时吞吐流图、CPU / 内存 / 磁盘仪表、多时间范围历史图表、Ping 延迟统计、月度流量配额与点击复制 IP。
- **触摸读数**：按住图表左右滑动选择时间，松手后读数保留 1 秒；桌面端悬停查看。
- **多语言与章节裁剪**：内置简体中文、繁體中文、English，后台可按需隐藏地图 / 流量 / 服务器章节。

---

## 安装方法

1. 下载主题安装包 `Sakura-v*.zip`（或按下方步骤自行打包）。
2. 登录 Komari 管理后台，进入 **主题管理** → **上传主题**，选择 `.zip` 文件。
3. 启用 **Sakura · 樱花** 主题。
4. 在后台 **主题设置** 中按需配置站点名称、壁纸、音乐、面板坐标等，保存后刷新前台生效。

---

## 主题设置一览

| 分组 | 配置键 | 说明 | 默认值 |
| :--- | :--- | :--- | :--- |
| **站点与章节** | `custom_title` | 自定义站点显示名称（留空用 Komari 站名） | `""` |
| | `announcement` | 首页公告 / 维护提示 | `""` |
| | `footer_text` | 页脚附加文字 | `""` |
| | `show_map_chapter` | 显示第一章「地图」 | `true` |
| | `show_weather_chapter` | 显示第二章「流量」 | `true` |
| | `show_servers_chapter` | 显示第三章「服务器」 | `true` |
| **场景与壁纸** | `weather` | 默认天气：`auto` / `clear` / `rain` | `clear` |
| | `wallpaper_clear_url` | 晴天壁纸直链（默认 ACG 随机图 API） | ACG API |
| | `wallpaper_rain_url` | 雨天壁纸直链（默认 ACG 随机图 API） | ACG API |
| | `wallpaper_fallback_timeout` | 外链壁纸超时秒数 | `20` |
| | `rain_effect` | 雨丝与涟漪动画 | `true` |
| | `ambient_fx` | 漂浮微粒与离线特效 | `true` |
| **背景音乐** | `bgm_enabled` | 默认自动播放（Sakura 默认关，手动点开） | `false` |
| | `bgm_shuffle` | 随机起播与连播 | `false` |
| | `bgm_volume` | 首次访问默认音量（0–100） | `45` |
| | `bgm_url` | 自定义歌单，每行 `曲名 \| 直链` | ACG 钢琴歌单 |
| **地图与定位** | `ip_geolocation` | 按节点 IP 解析机房城市并缓存 30 天 | `true` |
| | `hub_location` | 面板坐标（纬度,经度） | `""` |
| | `custom_coordinates` | 自定义节点位置 JSON | `""` |
| **服务器总览** | `default_server_view` | `cards` / `list` | `cards` |
| | `show_card_ping` | 卡片三网延迟与丢包 | `true` |
| | `server_sort` | `name` / `weight` | `name` |
| | `warn_threshold` | 高负载预警阈值（%） | `80` |

---

## 本地开发与自行打包

环境要求：Node.js `>= 20`。

```bash
npm install
npm run dev     # 本地开发预览
npm run build   # 构建主题包
```

樱花瓣动画位于 `public/sakura.js`，可单独调整花瓣数量、下落速度与开关按钮样式。

---

## 协议

AGPL-3.0
