// 这里只放可以公开的内容。引号内留空时，页面不会跳转到其他账号。
window.journal = {
  about: [
    "我在这里分享 IC 前端知识，记录个人投资中的思考，也写读书笔记，收藏喜欢的电影和音乐。",
    "Hello Jupiter 是我在这个主页上写下的第一句话。"
  ],

  channels: {
    wechat: {
      name: "",    // 公众号名称
      id: "",      // 微信号
      qr: ""       // 例如 "assets/wechat.png"
    },
    xiaohongshu: "", // 小红书个人主页的完整 https 链接
    zhihu: ""        // 知乎个人主页的完整 https 链接
  },

  // 将条目放在对应栏目的 entries 中，按希望展示的顺序排列。
  // 外部文章格式 { title: "文章标题", url: "https://example.com/post", summary: "一行简介" }
  // 本站短文格式 { title: "随笔标题", text: "第一段。\n\n第二段。" }
  topics: {
    ic: {
      title: "IC 前端知识分享",
      intro: "记录数字电路设计和验证中遇到的问题，以及解决问题的方法。",
      tags: ["数字设计", "功能验证", "实践笔记"],
      entries: []
    },
    investing: {
      title: "个人投资",
      intro: "记下做投资决定时的想法，再回头看看哪些判断发生了变化。",
      tags: ["投资笔记", "个人复盘"],
      entries: []
    },
    reading: {
      title: "阅读与思考",
      intro: "读过的书、记下的问题，以及合上书之后的一些想法。",
      tags: ["读书笔记", "个人随笔"],
      entries: []
    },
    culture: {
      title: "电影与音乐",
      intro: "收藏喜欢的电影和音乐，写几句喜欢它们的理由。",
      tags: ["电影", "音乐"],
      entries: []
    }
  }
};
