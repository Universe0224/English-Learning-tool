# 英文学习工具

三个入口：背单词 / 考试训练场 / AI 设置。

## 目录

- `index.html` 引导页
- `vocab.html` 背单词（6,308 词 / 4,911 词族 / 四级别）
- `train.html` 考试训练场（33 套真题、计时作答、原文批注、AI 批改、上传试卷）
- `api.html` AI 设置
- `functions/ai.js` 边缘函数：代理 DeepSeek，密钥只从环境变量读取

## 部署

1. 将本目录作为静态站点发布（GitHub Pages / Cloudflare Pages / 任意静态托管均可）
2. 若需要 AI 能力，在支持边缘函数的平台部署 `functions/ai.js`，并配置环境变量 `DEEPSEEK_API_KEY`
3. 若只做纯静态托管，AI 相关按钮会提示未配置，其余功能不受影响

## 说明

- 源码中不含任何密钥
- 学习数据保存在浏览器 localStorage，不上传服务器

## License

Code is released under the MIT License (see `LICENSE`).

## Content notice

Question texts, reference answers and vocabulary data are compiled from third-party
public resources (e.g. the CET Practice open question bank). Copyright remains with
the original authors; they are provided for personal study and research only and must
not be used commercially. The MIT License covers code only and does not re-license
this content.