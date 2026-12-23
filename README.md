# 夜幕剧社 · GitHub Pages 好友联机版

六个剧本、原版规则和本地 AI 都已编入网页。用浏览器打开发布后的站点即可玩。朋友无需安装 Node.js，也无需登录 GitHub。

## 第一次发布

1. 在 GitHub 新建空仓库，例如 `nightfall`。GitHub Free 个人账号使用公开仓库。网页脚本包含剧本和谜底，适合互相信任的好友局。
2. 将部署包解压。点仓库的 **uploading an existing file** 或 **Add file → Upload files**，拖入解压后的全部文件，提交到 `main`。打开仓库首页，确认第一层直接能看到 `index.html`、`game.js`、`game.css` 和 `network.js`。不要上传 ZIP，也不要多套一层文件夹。
3. 打开 **Settings → Pages**。在 **Build and deployment** 中选择 **Deploy from a branch**，分支选择 **main**，目录选择 **/ (root)**，保存。
4. 等待发布完成，点 **Visit site**。一般项目地址形如 `https://用户名.github.io/nightfall/`。使用 Pages 的 HTTPS 网址，不能靠双击本机 index.html 开联机房。

## 开房与续局

- 建房者打开大厅，选剧本并点「创建房间」或「好友组局」。准备阶段复制邀请链接发到群里。朋友打开邀请链接，填昵称、进房、准备，最后由房主开场。也可打开同一站点后输入六位房间码。
- 《鹅呢？》支持 4 至 6 席，允许 AI 补位。另五本的多人局沿用原人数下限。一个人可在任意剧本详情里选择单人模式。
- 一人一台设备或独立浏览器。**建房设备要保持在线**，最好用电脑，不要锁屏或让页面休眠。网页联机不支持转让房主。建房者刷新或关闭后，请先用同一设备、同一浏览器打开原网址，从「对局记录」恢复，其他人再重连。
- 主存档位于建房者浏览器，最后一次有效更新后保留约 24 小时。清理网站数据、关闭隐私窗口、换域名或改项目路径可能导致无法续局。避免在对局期间更新站点。

## 连接与隐私

Pages 提供静态文件。建房设备运行原游戏引擎，按席位分发各自可见的角色、线索和私聊。浏览器通过 PeerJS 公共信令服务建立 WebRTC 数据通道，必要时可使用中继。建房设备保存完整对局，包含私聊和身份。请只邀请可信好友，别发送真实敏感信息。

若连不上，请先让房主保持前台，复制最新邀请链接，改用系统浏览器。若仍失败，双方可切换 Wi-Fi 或移动网络再试。部分网络无法访问公共信令或无法建立 WebRTC 通道，Pages 本身不会替代联机服务。站点维护者可在 network.js 中为 window.NIGHTFALL_PEER_OPTIONS 配置自己的公开 PeerServer 参数。网页上的配置对访问者可见，不要放入私密密钥。

单人局使用本地 AI，不依赖信令。这里没有 Node.js 模型代理或云端数据库。如需服务端保管谜底、长期托管房间或调用私有模型，请使用完整服务器版。

[GitHub Pages 发布说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [PeerServer Cloud](https://peerjs.com/server/cloud)
