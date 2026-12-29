# Aeolusa · 木星手记

双击 [index.html](./index.html) 可在浏览器中预览。页面使用本地 SVG 和系统字体，无需安装依赖或运行构建命令。

## 更新内容

日常维护只需编辑 [content.js](./content.js) 并刷新页面。文件内容会公开，账号信息可以留空。

| 位置 | 用途 |
| --- | --- |
| `about` | 「关于我」的段落，每个字符串单独成段 |
| `channels.wechat.name` | 微信公众号名称 |
| `channels.wechat.id` | 可复制的微信号 |
| `channels.wechat.qr` | 公众号二维码图片的相对路径，例如 `assets/wechat.png` |
| `channels.xiaohongshu`、`channels.zhihu` | 个人主页完整的 HTTPS 地址 |

公众号名称、微信号和二维码可分开填写。如果只提供名称，页面支持复制名称。小红书和知乎填入链接后会直接打开对应主页。

## 添加文章或随笔

四个栏目分别是 `topics.ic`（IC 前端）、`topics.investing`（个人投资）、`topics.reading`（阅读与思考）和 `topics.culture`（电影与音乐）。

每个栏目都有 `title`、`intro`、`tags` 和 `entries`。当 `entries` 为空时显示栏目简介和主题词，添加内容后按填写顺序展示条目。可将对应的 `entries: []` 替换为下面的示例，并改成实际内容。

```js
entries: [
  {
    title: "站外文章标题",
    url: "https://example.com/article",
    summary: "这篇文章的简短介绍"
  },
  {
    title: "站内随笔标题",
    text: "第一段。\n\n第二段。"
  }
]
```

`url` 使用完整 HTTPS 地址，`summary` 可省略。使用 `text` 时，读者可以直接展开阅读。文字按纯文本显示，使用 `\n\n` 分段。

## 站点文件

- 首页文案和栏目入口位于 [index.html](./index.html)。
- [styles.css](./styles.css) 定义响应式布局和浅色、深色配色。
- [site.js](./site.js) 处理栏目、社交入口和弹窗导航。
- [assets/mark.svg](./assets/mark.svg) 是页眉和浏览器标签图标，[assets/jupiter.svg](./assets/jupiter.svg) 是首页插画。

发布时保持根目录结构，保留 `.nojekyll`。可以通过 `#ic`、`#investing`、`#reading` 和 `#culture` 直接访问各栏目。
