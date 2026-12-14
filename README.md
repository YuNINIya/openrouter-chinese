# OpenRouter 中文化插件（模板版）

参考 [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) 的架构，为 [openrouter.ai](https://openrouter.ai/) 做的汉化油猴脚本最简模板。

## 安装

1. 浏览器装好 Tampermonkey / Violentmonkey 扩展
2. 新建脚本，粘贴 openrouter-chinese.user.js 全部内容，保存
3. 打开 https://openrouter.ai/ 即生效

## 架构说明（精简自 github-chinese）

- **静态词典** `PUBLIC_STATIC`：英文整句 → 中文，精确匹配（区分大小写、含标点）
- **正则规则** `PUBLIC_REGEXP`：处理含动态内容的句子，按顺序匹配第一条命中即停
- **全量遍历**：页面加载后遍历一次 `document.body`
- **MutationObserver**：OpenRouter 是 Next.js SPA，站内跳转/动态渲染的增量 DOM 由观察器实时翻译
- **title 翻译**：静态词典 + 正则兜底
- 含中文的文本节点直接跳过（防重复处理）；`pre/code/.notranslate` 内不翻译

## 后期扩充方式

- 加词条：往 `PUBLIC_STATIC` 里加 `"English": "中文"`
- 加动态句：往 `PUBLIC_REGEXP` 里加 `[/正则/, "替换"]`
- 页面按类型拆分词典（对齐 github-chinese 的页面配置思路）时，再引入 pathname 分发

## 已验证范围（2026-12-14）

首页、/models（筛选器、视图切换、模型卡片标签）、/rankings（分类标签、图表选项）三个页面注入后均正常翻译，SPA 软导航（点导航按钮切换页面）后新内容可被观察器实时翻译。

## 许可

GPL-3.0（与参考项目一致）
