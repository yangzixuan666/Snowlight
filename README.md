<p align="center">
  <strong>简体中文</strong>　·　<a href="README.en.md">English</a>
</p>

<h1 align="center">雪光来信 · Snowlight</h1>

<p align="center">写下一个名字，让四只麋鹿把你的祝福送过星空。</p>

<p align="center">
  <a href="https://yangzixuan666.github.io/Snowlight/"><strong>观看完整动画</strong></a>　·　
  <a href="https://yangzixuan666.github.io/Snowlight/?scene=write"><strong>写一张贺卡</strong></a>　·　
  <a href="LICENSE">MIT 许可</a>
</p>

<p align="center">
  <a href="https://yangzixuan666.github.io/Snowlight/?scene=tree"><img width="32%" src="docs/tree.jpg" alt="跳到片段一，冰白粒子盘旋成圣诞树"></a>
  <a href="https://yangzixuan666.github.io/Snowlight/?scene=sleigh"><img width="32%" src="sky.jpg" alt="跳到片段二，麋鹿拉着雪橇掠过星球"></a>
  <a href="https://yangzixuan666.github.io/Snowlight/?scene=finale"><img width="32%" src="docs/finale.jpg" alt="跳到片段三，圣诞老人和圣诞快乐在烟花中显现"></a>
</p>
<p align="center"><sub>点击任一画面，从这一幕开始播放</sub></p>

**雪光来信**是一张用 WebGL 2 和 Canvas 绘制的竖屏圣诞贺卡。38 秒里，一点星光从冰原升起，绕成一棵圣诞树。镜头跟着雪橇穿过星轨，最后，圣诞老人和你写的那句话一起出现在雪地上方。

## 送给一个人

1. 打开[贺卡编辑器](https://yangzixuan666.github.io/Snowlight/?scene=write)，填写收件人、署名和祝福。名字可以留空。
2. 点击「生成专属贺卡」，再点「预览片尾」，看看这句话落在画面里的样子。
3. 返回「分享贺卡」，复制链接发给朋友，或用「二维码海报」生成一张可保存的竖屏图片。对方打开后点击「拆开贺卡」即可播放。

**分享前请留意**　贺卡内容编码在链接的 `#c=` 片段里。页面无需数据库，打开贺卡也无需登录。编码没有加密，拿到链接或二维码的人都能读到全文。请勿填写敏感信息。

## 播放和导出

| 功能 | 使用方式 |
| --- | --- |
| 实时播放 | 轻点画面暂停或继续，拖动进度条定位。桌面端也可在页面空白处按空格键。 |
| 画质与帧率 | 点击「4K 原画」，可在 2160p、1440p、1080p 间切换并查看实时帧率。预览速度取决于设备和屏幕刷新率。 |
| 逐帧导出 | 浏览器支持所需的 WebCodecs 编码配置和文件保存接口时，画质菜单会显示 MP4 导出入口。目标为 2160 × 3840、240 帧/秒，共 9,120 帧。 |

开源版为无声版。导出时建议使用支持上述功能的桌面浏览器，保持页面在前台并预留至少 1 GB 空间。手机内置浏览器可能无法导出。若播放卡顿，可先试试 1080p。

## 本地运行

只需静态服务器，无需安装前端依赖或配置密钥。以下命令使用 Git 和 Python 3。

```sh
git clone https://github.com/yangzixuan666/Snowlight.git
cd Snowlight
python3 -m http.server 8000 --bind 127.0.0.1
```

在支持 WebGL 2 的浏览器中打开 [本机预览](http://127.0.0.1:8000/)。本地生成的链接指向本机。要发给朋友，请在公开的 HTTPS 站点生成贺卡。

## 修改与部署

| 你想改什么 | 从这里开始 |
| --- | --- |
| 粒子、镜头和片尾字形 | [winter.js](winter.js) 中的 `Starlight.paint` 与 `loveLetters` |
| 星空、山脊和冰面 | [night.js](night.js) 中的 `iceLandscape` |
| 贺卡文案、分享链接和二维码海报 | [letter.js](letter.js) 中的 `defaultNote`、`url` 与 `drawPoster` |
| 播放器、画质和逐帧导出 | [index.html](index.html) 与 [encode.js](encode.js) |

将仓库根目录部署到静态托管服务即可。使用 GitHub Pages 时，在 **Settings → Pages** 选择 **Deploy from a branch**，保存 `main` 分支的 `/ (root)` 目录。使用自己的域名时，请同步修改两份 README 里的演示链接。

## 许可与致谢

项目自有部分采用 [MIT 许可证](LICENSE)。开发过程中使用了 AI 辅助编程。预览图取自项目自身的渲染画面，中文粒子字形取样于设备字体。

- [QR Code Generator](qr.js) 由 Kazuhiko Arase 开发，[mp4-muxer](mux.js) 由 Vanilagy 开发。两者均保留各自的 [MIT 许可及版权声明](licenses.txt)。
- 英文手写字体 Great Vibes 采用 [SIL Open Font License 1.1](OFL.txt)。
