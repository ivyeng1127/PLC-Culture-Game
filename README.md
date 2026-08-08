# PLC 文化拼图挑战 | PLC Culture Challenge

一个纯前端、可离线游玩的小游戏，帮助大家熟悉 PLC 的三大文化支柱（Professionalism 专业思维 / Learnability 持续更新 / Credibility 高效可靠）与九条核心价值内容。

## 怎么打开游玩

不需要安装任何软件，也不需要联网：

1. 找到这个文件夹（`plc-culture-game` / `PLC Culture Game`）
2. 双击其中的 **`index.html`**
3. 会用你电脑默认的浏览器（Chrome / Edge / Safari 都可以）直接打开游戏

> 关闭 Wi-Fi / 拔掉网线也完全不影响游玩——所有素材、样式、逻辑都在本地文件里，没有任何外部连接。

## 两个游戏模式

- **配对游戏 Memory Match**：选一个支柱（或"全部挑战"），翻牌配对"价值名称"和对应的"关键词"，配对成功会展开完整的双语说明，并计算翻牌次数、用时。
- **情境判断题 Scenario Quiz**：选一个支柱后随机抽 3 道情境题作答，选对会高亮正确答案并展开对应价值的双语说明。

页面上方可以随时用"Memory Match / 配对游戏"和"Scenario Quiz / 情境判断题"两个标签切换模式。

## 分享给同事

**方法一：直接传文件夹（最简单）**
把整个项目文件夹压缩成一个 zip 发给同事，对方解压后一样双击 `index.html` 就能玩，不需要装任何东西。

**方法二：部署到 GitHub Pages（拿到一个可分享的网址）**
1. 到 GitHub 建一个新仓库
2. 把这几个文件和文件夹上传上去：`index.html`、`style.css`、`script.js`、`data.js`、`assets/`
3. 到仓库的 Settings → Pages 里开启 GitHub Pages
4. 几分钟后就会拿到一个公开链接，发给同事用浏览器打开即可

## 文件结构

```
PLC Culture Game/
  index.html          页面骨架 + 模式/支柱切换入口
  style.css           色彩系统、排版、动画样式
  script.js           两个游戏模式的完整逻辑
  data.js             价值内容数据、支柱信息、情境判断题题库
  assets/
    logo.png          PLC Consulting Group 标志
    mascot-fox.svg     Professionalism 吉祥物：橘色小狐狸
    mascot-owl.svg     Learnability 吉祥物：薄荷绿猫头鹰
    mascot-shiba.svg   Credibility 吉祥物：天蓝色柴犬
  content.md          项目内容说明书（原始需求文档）
```

## 技术说明

- 纯原生 HTML / CSS / JavaScript，没有使用任何框架、外部字体或 CDN 资源
- 吉祥物为手绘 SVG 原创设计
- 已做过手机窄屏（≤420px）的排版适配
