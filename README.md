# 英语学习工具

三个入口：背单词 / 考试训练场 / AI 设置。

## 目录

- `index.html` 引导页
- `vocab.html` 背单词（6,308 词 / 4,911 词族 / 四级别）
- `train.html` 考试训练场（33 套真题、计时作答、原文批注、AI 批改、上传试卷）
- `api.html` AI 设置
- `functions/ai.js` 边缘函数：代理 DeepSeek（也可以换成其他的ai），当前测试仅用ds，密钥只从环境变量读取

## 部署

1. 将本目录作为静态站点发布
2. 若需要 AI 能力，在支持边缘函数的平台部署 `functions/ai.js`，并配置环境变量 `DEEPSEEK_API_KEY`
3. 若只做纯静态托管，AI 相关按钮会提示未配置，其余功能不受影响

## 说明

- 源码中不含任何密钥，如果想要尝试可以自行获取
- 学习数据保存在浏览器 localStorage，不上传服务器
- 源码中不含任何的未经授权的试卷，仅有的一份是我们自己用ai结合之前所做出来的卷子创造出来的CET 6级卷，仅供参考，若想要获取真题卷请亲自上网获取

## License

Code is released under the MIT License (see `LICENSE`).
