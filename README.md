# WhiteDragonPet · 小白龙桌宠

一只可以拎起来、会犯困、偶尔还会过度防御的小龙。你可以给她画一个新动作，也可以换成自己的角色。

![星尘、过度防御与悬空动作预览](docs/demo.gif)

**先看动作**　下载源码并解压，双击 [preview.html](preview.html)。点动作名切换，换深浅背景看透明边缘，也可以直接拖入本地 WebM。推荐用 Chrome 打开。

**一起画**　双击 [turnaround.html](turnaround.html)，分别导入日常、阿巴两张横向三视图。点任意视角并排对照，左右键切换，也能打印成 PDF。图片只在本机打开，刷新后重新选图。

### 角色参考

- 日常龙的[白靴](assets/daily/boots.svg)和[菱晶](assets/daily/crystals.svg)是两层独立的矢量配饰。两张画布均为 1672 × 941，先放白靴，再叠菱晶。图形位于画布下方，透明部分留给角色。
- [去图库看阿巴龙三视图 ↗](https://xn--pssy23gqgbz2d718b.com/works/gpt202610310001.html)。图库的图片署名为「这个刀子真甜」。日常龙的造型也参考了这张图。图库作品及两张完整设定图不在本仓库的 MIT 许可范围内。

## 跑在桌面上

建议使用 Node.js 24 和 pnpm 11。在源码目录运行以下命令。首次安装和启动需要联网下载依赖和 Electron，之后可离线运行。

```sh
pnpm install --frozen-lockfile
pnpm start
```

- 单击小龙，看她举盾。按住拖动，松手回到待机。
- 右键可以点播动作、睡觉、换角色或退出。窗口获得焦点后也可以按 Esc 退出。
- 右键选择「加载本地角色包」，打开存放 WebM 的目录。只读取这一层的动画文件。也可以从终端指定目录。

```sh
pnpm exec electron . "--pack=/path/to/my-clips"
```

| 触发方式 | 优先播放的文件 |
| --- | --- |
| 待机 | 星尘.webm |
| 拖动 | 悬空.webm |
| 睡觉 | 呼呼.webm |
| 单击 | 阿巴阿巴.webm，其次是过度防御.webm |
| 右键点播 | 目录里的其他动作也能选 |

一个 WebM 就能组成角色包。文件名用中英文、数字、空格、短横线或下划线，主体不超过 64 个字符，扩展名用小写。建议统一画布大小和脚底位置，防止切换动作时角色忽大忽小。

## 从整张关键帧到透明动画

渲染另需带 libvpx-vp9 编码器的 FFmpeg。把 ffmpeg 加入 PATH，或设置 FFMPEG 环境变量指向可执行文件。

```sh
node tools/render.cjs --list
node tools/render.cjs 过度防御
node tools/render.cjs --poses 星尘
```

第二行会用示例小龙生成 `out/过度防御.webm`。第三行会列出星尘动作需要的原画编号。把四张完整姿势命名为 `0.png` 到 `3.png`，放进 `local/poses/`，每张都用 640 × 360 的透明画布。再运行以下命令。

```sh
node tools/render.cjs 星尘 local/poses
pnpm exec electron . "--pack=./out"
```

渲染器根据时间选择整张姿势图，在前后叠加特效，用 FFmpeg 输出每秒 60 帧的透明 WebM。角色动作的细腻程度仍取决于原画和时序。想改节奏、加动作或帮忙测试，见[参与指南](CONTRIBUTING.md)。

## 这个版本包含什么

- [app](app) 是独立的 Electron 桌宠播放器。没有账号、对话读取、云端模型或自动监听编程任务的功能。
- [examples](examples) 有五段可以直接播放的原创小龙示例。角色由 [hatchling.cjs](tools/hatchling.cjs) 绘制。
- [recipes](tools/recipes) 包含 42 个动作的时序与特效。其余动作需要你准备对应的整张原画才能还原。内置小龙只为上述五个示例设计。
- 三视图工具随仓库提供，角色设定图由使用者在本地导入。社区角色原图、改稿和衍生动画均未打包。
- 目前提供源码，已在 macOS 上测试。欢迎 Windows 和 Linux 用户反馈显示、透明度和拖动表现。

## 从哪里开始贡献

想帮小龙把动作做得更自然？可以挑一个具体问题试试。

1. 拖起再松手，怎样让尾巴多晃一下再停，角色大小始终不跳？
2. 在预览页加首尾帧对照，方便画师检查一段循环接得顺不顺。
3. 做一段自己的「阿巴待机」，让两次眨眼之间有点意外。

早期桌宠原型使用了 [dsh-pet](https://github.com/PC2005-cloud/dsh-pet)。感谢这个项目带来的灵感。这里的独立播放器不依赖原客户端。

本仓库的代码和自制示例按 [MIT](LICENSE) 发布。各依赖沿用各自的许可。导入工具的本地素材仍归各自权利人所有。
