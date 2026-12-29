(() => {
  "use strict";

  const { about, topics, channels } = window.journal;
  const panel = document.querySelector("#panel");
  const closeButton = panel.querySelector(".close");
  const kind = document.querySelector("#panel-kind");
  const heading = document.querySelector("#panel-title");
  const body = document.querySelector("#panel-body");
  const homeTitle = document.title;
  const platforms = new Map();

  function add(parent, tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    parent.append(element);
    return element;
  }

  function icon(parent, id) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    const use = document.createElementNS(ns, "use");
    use.setAttribute("href", "#" + id);
    svg.setAttribute("aria-hidden", "true");
    svg.append(use);
    parent.append(svg);
  }

  // Configuration is plain text. Only a complete HTTPS address leaves this page.
  function publicLink(value) {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
      const url = new URL(value);
      return url.protocol === "https:" ? url.href : "";
    } catch {
      return "";
    }
  }

  function external(anchor, url) {
    anchor.href = url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
  }

  for (const link of document.querySelectorAll("[data-channel]")) {
    const key = link.dataset.channel;
    const url = publicLink(channels[key]);
    platforms.set(key, { name: link.textContent.trim(), url });
    if (url) external(link, url);
  }
  for (const link of document.querySelectorAll('a[href^="#"]:not(.wordmark)')) {
    link.setAttribute("aria-haspopup", "dialog");
  }

  function action(parent, label, key, url) {
    const link = add(parent, "a", label, "action");
    if (url) {
      external(link, url);
    } else {
      link.href = "#" + key;
    }
    icon(link, url ? "out" : "arrow");
  }

  function renderTopic(topic) {
    kind.textContent = "木星手记";
    heading.textContent = topic.title;
    add(body, "p", topic.intro);
    const posts = topic.entries.filter(entry => entry.title && (publicLink(entry.url) || entry.text));
    if (!posts.length) {
      const tags = add(body, "ul", "", "tags");
      for (const tag of topic.tags) add(tags, "li", tag);
      return;
    }
    const list = add(body, "ul", "", "entries");
    for (const post of posts) {
      const item = add(list, "li");
      const url = publicLink(post.url);
      if (url) {
        const link = add(item, "a", "", "entry");
        external(link, url);
        const label = add(link, "span");
        add(label, "strong", post.title);
        if (post.summary) add(label, "small", post.summary);
        icon(link, "out");
      } else {
        const details = add(item, "details");
        add(details, "summary", post.title);
        add(details, "p", post.text, "note");
      }
    }
  }

  function renderWechat() {
    const { name, id, qr } = channels.wechat;
    if (!name && !id && !qr) {
      add(body, "p", "公众号信息暂未公开。");
      return;
    }
    heading.textContent = name || "微信公众号";
    if (qr) {
      const frame = add(body, "div", "", "qr-frame");
      const image = add(frame, "img", "", "qr");
      image.alt = (name || "微信公众号") + "二维码";
      const hint = add(body, "p", "微信扫码或长按识别二维码。");
      image.addEventListener("error", () => {
        frame.remove();
        hint.textContent = name || id ? "请在微信中搜索公众号。" : "二维码暂时无法显示。";
      });
      image.addEventListener("load", () => {
        // This WeChat poster includes the account name and instructions below the code.
        if (image.naturalWidth === 1059 && image.naturalHeight === 1164) {
          frame.classList.add("wechat-poster");
        }
      });
      image.src = qr;
    } else {
      add(body, "p", "在微信中搜索公众号即可关注。");
    }
    if (id) add(body, "p", "微信号　" + id);
    if (id || name) {
      const button = add(body, "button", id ? "复制微信号" : "复制公众号名称", "copy");
      button.type = "button";
      button.setAttribute("aria-live", "polite");
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(id || name);
          button.textContent = "已复制";
        } catch {
          button.textContent = "请选中上方文字手动复制";
        }
      });
    }
  }

  function renderPlatform(key) {
    const { name, url } = platforms.get(key);
    kind.textContent = "关注我";
    heading.textContent = name;
    if (key === "wechat") {
      renderWechat();
    } else if (url) {
      action(add(body, "div", "", "actions"), "前往" + name + "个人主页", key, url);
    } else {
      add(body, "p", name + "主页链接暂未公开。");
    }
  }

  function renderAbout() {
    kind.textContent = "关于我";
    heading.textContent = "你好，我是 Aeolusa。";
    for (const paragraph of about) add(body, "p", paragraph);
    action(add(body, "div", "", "actions"), "关注我", "follow");
  }

  function renderFollow() {
    kind.textContent = "Aeolusa";
    heading.textContent = "关注我";
    const list = add(body, "div", "", "actions");
    for (const [key, platform] of platforms) action(list, platform.name, key, platform.url);
  }

  // Fragment URLs work with GitHub Pages, local files, refresh and browser history.
  function showCurrentView() {
    const key = location.hash.slice(1);
    body.replaceChildren();
    if (key === "about") renderAbout();
    else if (key === "follow") renderFollow();
    else if (platforms.has(key)) renderPlatform(key);
    else if (Object.hasOwn(topics, key)) renderTopic(topics[key]);
    else {
      if (panel.open) panel.close();
      document.title = homeTitle;
      return;
    }
    document.title = heading.textContent + " · " + homeTitle;
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
    closeButton.focus({ preventScroll: true });
  }

  function dismiss() {
    history.replaceState(null, "", location.href.split("#")[0]);
    showCurrentView();
  }

  closeButton.addEventListener("click", dismiss);
  panel.addEventListener("cancel", event => {
    event.preventDefault();
    dismiss();
  });
  panel.addEventListener("click", event => {
    if (event.target === panel) dismiss();
  });
  window.addEventListener("hashchange", showCurrentView);
  showCurrentView();
})();
