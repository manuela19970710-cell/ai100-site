# 深度进化 · AI100 / AI EVOLVING — 节目网站

参考 nexttoken.tv/weekly/012 的单期页信息结构；主题色、标题字体与颗粒质感取自节目片头《转场3.mp4》。

## 打开方式

- 直接双击 `site/index.html` 即可在浏览器打开（纯静态，无需构建、无需本地服务）。
- 部署：把 `site/` 目录整体上传到任意静态托管（Vercel / Netlify / GitHub Pages / 对象存储）即可，`index.html` 为入口。

## 目录结构

```
深度进化-AI100-节目网站/
├── README.md
├── index.html            首页（片头 + 最新一期 + 全部 10 期 + 关于节目）
├── episodes/
│   └── vol-01.html … vol-10.html   单集页
└── assets/
    ├── css/base.css      设计令牌与通用组件（颜色、字体、导航、页脚）
    ├── css/home.css      首页样式
    ├── css/episode.css   单集页样式
    ├── js/site.js        导航、滚动入场、时间轴目录高亮
    ├── js/data.js        节目数据（可直接编辑）
    ├── data.json         同上的 JSON 版
    ├── fonts/*.woff2     思源宋体 Black、思源黑体 Regular/Medium（已按本站用字裁剪，可离线使用）
    ├── img/grain.svg     胶片颗粒纹理
    └── video/intro.mp4   节目片头（已转 H.264，浏览器可直接播放）
```

## 视觉规范

| 项 | 值 |
| --- | --- |
| 主题渐变 | `linear-gradient(125deg, #f9d16a 0%, #f5b949 30%, #ee8f2b 68%, #df701a 100%)` |
| 墨色（标题/正文） | `#16120c` |
| 纸色（页面底色） | `#fbf4e6` |
| 标题字体 | 思源宋体 Black（`--serif`）；英文使用 EB Garamond / Georgia 衬线 + 宽字距 |
| 正文字体 | 思源黑体 Medium（`--sans`） |
| 标题投影 | `text-shadow: 0.05em 0.07em 0 rgba(126,48,0,.22)` |

颜色与字体均取自片头定帧；统一在 `assets/css/base.css` 的 `:root` 中调整即可全站生效。

## 内容维护

方式一（推荐）：改 `assets/js/data.js` 后用脚本重新生成全部页面（生成脚本见上一级 `scripts/generate.py`）。
方式二：直接编辑对应 `episodes/vol-XX.html`，期号、标题、简介、嘉宾、时间轴都是普通 HTML。

两处收听入口当前统一指向：

- 小宇宙：https://www.xiaoyuzhoufm.com/podcast/69008a5a63bfee9e000e8802
- 哔哩哔哩：https://space.bilibili.com/3546864693545061

## 说明

- 期号、标题、简介、嘉宾、时间轴均取自节目公开信息，未编造。VOL.01–VOL.03 在节目公开简介中没有逐段时间轴，页面如实标注为「未提供逐段时间轴」。
- 节目公开页只提供相对时间（如「1 天前」「3 个月前」），因此站点使用期号与时长作为标识，不虚构录制或发布的具体日期。
- 每期独立的小宇宙 / B 站单集链接未提供，收听入口统一指向节目主页与 B 站空间页；拿到单集链接后，可在 `data.js` 中按期补上。
