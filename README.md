# OneStroke

**一人一笔 · One Stroke Each**

![蓝色铅笔画面中的人物与放射线](docs/cover.jpg)

以 Mili 的《world.execute(me);》为原曲的非官方同人 MV。故事从一张纸、一条线开始，经过十二次执行与六页报数，最后由屏幕内外的两个人共同完成一笔。

全片 83 镜，13,015 帧，60 fps，含 5 秒静音片头。时长 03:36.917。画面包含快速切换和闪烁。角色图像、代码和部分文字使用了 AI 辅助创作。

[逐镜分镜表](STORYBOARD.md) · [时间点](data/timing.csv) · [署名和使用范围](CREDITS.md)

## 先看无声预览

准备 Python 3.10 或以上、带有 libmp3lame 的 FFmpeg 和支持 WebGL 2 的 Chrome。运行以下命令，再用 Chrome 打开生成的 `build/demo.html`。该文件内嵌九张图集和生成的静音音轨，常规歌词位置以行号代替，固定的标题、设计字和剧情对白保留。生成过程不读取本地音乐和歌词。

```sh
python -B pack.py --demo
```

空格播放或暂停，逗号和句号逐帧后退或前进。下拉菜单可跳转至各个镜头。

## 在本地导出完整影片

完整导出用到 Node.js 20 或以上、npm、Chrome、FFmpeg、FFprobe 和 Python。项目在 Windows 下测试，浏览器的 WebCodecs 需要能编码 H.264。系统字体和显卡会影响字形与编码结果。

1. 在仓库根目录放入自行准备、有权使用的 `song.mp3`。时间基准是 44.1 kHz 双声道，解码后每声道 9,345,084 个采样，长度约 211.907 秒。片头由程序补入。
2. 在根目录放入 UTF-8 编码的 `lyrics.txt`，按照 [129 个显示时间点](data/timing.csv)逐行填写，不加时间戳或空行。已有原工程时，也可用原有的 `data/lyrics.csv`，同时存在时优先使用文本文件。
3. 运行下列命令。构建生成 `OneStroke_Player.html`、`score.js` 和本地分镜索引。用 Chrome 打开播放器，或运行 `npm start` 访问终端输出的本机地址。

```sh
npm ci
python -m pip install -r requirements.txt
npm run build
npm run verify:full
```

| 命令 | 用途 |
| --- | --- |
| `npm run demo` 和 `npm test` | 生成并检查离线无声预览 |
| `npm run hd` | 导出 `build/OneStroke_1080p60.mp4` |
| `npm run uhd` | 直接在 3840×2160 画布绘制并导出 `build/OneStroke_4K60.mp4` |
| `npm run check:uhd` | 检查原曲对齐与快速明暗变化，生成分镜缩略图 |
| `npm run check:staged` | 检查暂存文件、时间表和常见误提交项 |

本机导出还会留下同名的 H.264 中间文件。检查通过后可以清除它。不要将本地播放器、录音、完整歌词、导出影片和构建目录加入源代码仓库。

## 画面如何构成

- [story.js](story.js) 定义各镜头的起点。[分镜表](STORYBOARD.md) 中的时间含片头，`display_s` 按歌曲计时，`movie_frame` 按成片计帧。
- [drawing.js](drawing.js) 与 [tracing.js](tracing.js) 控制淡线、短笔触和原画渐显。[matte.js](matte.js) 处理蓝纸上的人物边缘。
- [flow.js](flow.js) 按画面动作衔接 51 处切点。[press.js](press.js) 合成并保留纸纹和铅笔字。02:33 至 02:46 的 EXECUTION 和报数沿用原节奏。
- [record.mjs](record.mjs) 通过 Chrome 逐帧绘制，[sync.mjs](sync.mjs) 负责片头和音乐对齐。这里的导出命令独立渲染全片，无需历史成片。

## 署名

个人非商业同人创作，未获官方背书。曲名和角色名称用于作品说明。录音、歌词、角色图集和商标不在上游代码许可范围内。原始署名见 [UPSTREAM_CREDITS.md](UPSTREAM_CREDITS.md)，其中的路径与项目描述指向[上游工程](https://github.com/Nyankomintsu/world-execute-me-lyric-mv)。保留上游的 [MIT 许可](LICENSE)。
