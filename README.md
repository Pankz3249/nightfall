# 夜幕剧社 · GitHub Pages 好友联机版

六个剧本、原版规则和本地 AI 都已编入网页。用浏览器打开发布后的站点即可玩。朋友无需安装 Node.js，也无需登录 GitHub。

## 第一次发布

1. 在 GitHub 新建空仓库，例如 `nightfall`。GitHub Free 个人账号使用公开仓库。网页脚本包含剧本和谜底，适合互相信任的好友局。
2. 将部署包解压。点仓库的 **uploading an existing file** 或 **Add file → Upload files**，拖入解压后的全部文件，提交到 `main`。打开仓库首页，确认第一层直接能看到 `index.html`、`game.js`、`game.css` 和 `network.js`。不要上传 ZIP，也不要多套一层文件夹。
3. 打开 **Settings → Pages**。在 **Build and deployment** 中选择 **Deploy from a branch**，分支选择 **main**，目录选择 **/ (root)**，保存。
4. 等待发布完成，点 **Visit site**。一般项目地址形如 `https://用户名.github.io/nightfall/`。使用 Pages 的 HTTPS 网址，不能靠双击本机 index.html 开联机房。

## 联机怎么选

《鹅呢？》可选 3、4、5、6 人桌。三人桌为焦大火、唐响、金小满，其余角色通过留言补充证据。三位真人选三人桌，开局不会加入 AI。其他五本沿用各自人数。每人使用独立浏览器或设备。

**已经有 CloudBase 或 HTTPS 服务，推荐用云端房间。** 之前的服务需要用新版服务包重新部署才能支持三人桌和 Pages 跨域。运行一个实例，容器端口 8080。假设大厅在 https://alice.github.io/nightfall/ ，房间服务在 https://game.example.com ，按下面两步设置。

1. 服务端设置环境变量 `PAGES_ORIGIN=https://alice.github.io`，只写协议和域名，不带尾斜杠和项目名。自定义域名填实际来源。多个来源用英文逗号分隔。允许 OPTIONS、POST、GET，反向代理避免重复添加跨域头。另设随机 `GAME_KEY`，只私下告诉朋友。
2. 发布目录的 network.js 写入 `window.NIGHTFALL_CLOUD = "https://game.example.com";`，替换成你自己的 HTTPS 根地址并提交。不要把口令或 API 密钥填进去。之后大家直接打开 Pages 默认进入云端线路。也可以不改文件，房主在大厅展开「联机线路」，输入服务地址，点「检测并连接」，再创建房间并复制完整邀请链接。第一次使用自选服务器时请核对域名再确认。

**同一 Wi-Fi**　房主用服务包启动 Start-LAN.cmd，macOS 或 Linux 运行 `node lan.mjs`。大家打开窗口显示的同一个内网网址即可，无需 GitHub 或外网。也可从 Pages 的「联机线路」输入该地址跳转。只用可信内网，允许专用网络的防火墙提示，避免访客 Wi-Fi 的设备隔离。多个地址时选与手机同网段的一个。不要把 localhost 或 127.0.0.1 发给朋友。

**暂时没有云服务**　Pages 默认保留 PeerJS 直连。公共信令或 WebRTC 不通时，房主可用服务包的 Start-Internet.cmd 临时测试，详见服务包内的 开始联机.txt。浏览器直连由建房者同步和存档，保持页面前台在线，不要锁屏，续局时建房者先用原浏览器打开记录。切换线路前先结束本局，各线路的房间和存档不互通。

## 排查

- 云端地址加 /healthz 应返回 {"ok":true}。如直接打开正常而检测失败，请检查 PAGES_ORIGIN、HTTPS、网关预检和浏览器网络拦截。也可以全桌直接用云端根网址进入，跳过 Pages。
- 整条邀请链接要包含房间码和 #cloud 后的线路。若聊天软件截断链接，请双方手动切到同一服务再输六位码。不同来源的浏览器身份独立，续局用原入口。
- 单人离线陪玩可在直连线路使用，或者打开服务包内单独的《鹅呢？》HTML。Pages 脚本含谜底，适合熟人局。
