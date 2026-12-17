# WhiteDragonPet · GPT 小龙娘桌宠

我们想让 GPT 从聊天框里走出来，站在桌面一角。写代码时她会抱着电脑敲键盘，鼠标一拎，她就扑腾翅膀。偶尔你只是递了颗爱心，她已经开始过度防御了。

![从左到右，敲键盘、过度防御、《云间》悬空飞行](docs/demo.gif)

[下载完整源码和动作包](https://github.com/Hy-He221B/WhiteDragonPet/archive/refs/heads/main.zip) · [日常三视图](assets/turnarounds/daily.png) · [阿巴三视图](assets/turnarounds/aba.png) · [提一个新动作](https://github.com/Hy-He221B/WhiteDragonPet/issues/new?template=action.md)

## 先见见她

解压后，双击 **preview.html** 就能点播 42 个动作。试试「放克吉他」「草莓有几个R」和「阿巴待机」。如果浏览器不支持透明 WebM，可以用 Chrome 打开。

右边飞起来的那段叫[《云间》](assets/clips/悬空.webm)。在预览页点「悬空」，第二次振翼时留意她收起的小腿和慢半拍落下的裙摆。

双击 **turnaround.html** 看日常和阿巴两套设定。点任意一个角度并排比较，左右键切换正面、侧面和背面。可以保存 PNG、打印 PDF，或换上自己的画稿。

| 日常 | 阿巴 |
| --- | --- |
| [![日常形态](assets/turnarounds/daily.png)](assets/turnarounds/daily.png) | [![阿巴形态](assets/turnarounds/aba.png)](assets/turnarounds/aba.png) |

## 让她住进桌面

目前提供源码。推荐 Node.js 24 和 pnpm 11。在解压后的目录运行下面两条命令。首次安装和启动需要联网下载依赖和 Electron，之后可离线运行。

```sh
pnpm install --frozen-lockfile
pnpm start
```

- 单击进入「阿巴阿巴」，拖起来会循环播放 7 秒的《云间》，松手回到「星尘」待机。
- 右键点播动作、睡觉、叫醒或退出。窗口获得焦点后按 Esc 也能退出。
- 敲键盘、读论文等动作由你点播。独立播放器不读取对话，也不监听编程任务。
- 已在 macOS 测试，欢迎反馈 Windows 和 Linux 下的透明度和拖动表现。

想换自己的角色？右键选择「加载本地角色包」，选一个放着 WebM 的目录。只读取目录第一层的动画。用星尘、悬空、呼呼、阿巴阿巴作为文件名，就能对应待机、拖动、睡眠和点击。其他文件也可以从菜单点播。

## 一起做动作

[42 段透明动画](assets/clips) · [159 张完整姿势](assets/poses) · [时序与特效代码](tools/recipes) · [参与指南](CONTRIBUTING.md)

比如，想让她在待机时多眨一次眼，可以打开 [daily.cjs](tools/recipes/daily.cjs) 找到「星尘」，调整眨眼的时间，再生成一个版本。渲染需要带 libvpx-vp9 编码器的 FFmpeg，可以放进 PATH 或通过 FFMPEG 环境变量指定。

```sh
node tools/render.cjs --list
node tools/render.cjs --poses 星尘
node tools/render.cjs 星尘
pnpm exec electron . "--pack=./out"
```

输出的 `out/星尘.webm` 可以直接拖到预览页。想改画稿，把对应编号的透明 PNG 放进 `local/poses/`，运行 `node tools/render.cjs 星尘 local/poses`。每张图都保留完整角色，画布统一为 640 × 360。

播放器直接使用成片。渲染器根据时间选择姿势、叠加特效，以 60 fps 输出。拖动时直接播放《云间》的透明 WebM（1280 × 720，60 fps，420 帧）。用渲染器重绘「悬空」会得到早期的基础动作。《云间》的分层制作工程未随源码打包。

欢迎接力。会画画可以改一张表情，做动画可以试试让尾巴在落地后多晃一下，会写代码可以帮忙做首尾帧对比。只有一个好笑的点子也可以开 Issue。

## 创作来源与许可

这是社区的非官方同人项目。造型参考 ZipZipPipe 和冬冰的 GPT 娘创作。两套设定都从[白紫龙娘小GPT 三视图设定](https://xn--pssy23gqgbz2d718b.com/works/gpt202610310001.html)接力创作，图库图片署名「这个刀子真甜」。我们调整了日常表情、白靴和菱晶配饰，制作了整姿关键帧和桌宠动画。感谢 [dsh-pet](https://github.com/PC2005-cloud/dsh-pet) 给早期原型的启发。

本项目代码及贡献者有权许可的美术、动画改动按 [MIT](LICENSE) 开放。请保留许可和来源说明。上游作品及标志的权利归各自权利人所有，原图库页面没有单列这张底稿的 MIT 授权。
