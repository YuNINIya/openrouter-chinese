# OpenRouter 中文化插件

参考 [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) 的架构，为 [openrouter.ai](https://openrouter.ai/) 做的汉化油猴脚本。

## 安装

1. 浏览器装好 Tampermonkey / Violentmonkey 扩展
2. 新建脚本，粘贴 `openrouter-chinese.user.js` 全部内容，保存
   （脚本通过 `@require` 自动拉取词库 `locals.js`，无需手动装两份）
3. 打开 https://openrouter.ai/ 即生效

## 文件结构（与 github-chinese 相同的主文件/词库分离）

| 文件 | 职责 |
|------|------|
| `openrouter-chinese.user.js` | 主脚本：翻译逻辑（遍历、观察器、title 翻译），一般不动 |
| `locals.js` | 词条库：所有中文词条集中在这里，日常维护只改这个文件 |

词库结构（对齐 github-chinese，为后期按页面拆分预留）：

```js
I18N["zh-CN"] = {
    public: {
        static: { "English": "中文", ... },   // 静态词典：整句精确匹配
        regexp: [ [/正则/, "替换"], ... ],     // 动态句：按顺序第一条命中即停
        title: {
            static: { ... },                  // 浏览器标题精确匹配
            regexp: [ [/正则/, "替换"], ... ],
        },
    },
};
```

## 主脚本翻译逻辑

1. 静态词典精确匹配（优先）
2. 正则规则处理含动态内容的句子
3. 页面加载后全量遍历一次 `document.body`
4. MutationObserver 实时翻译 SPA 路由切换/动态渲染的增量 DOM
5. 每次变化后顺手翻译 `document.title`

含中文的文本节点跳过（防重复）；`pre/code/.notranslate` 内不翻译。

## 自动更新

脚本头部带 `@updateURL` / `@downloadURL`（指向本仓库 raw 的主脚本），Tampermonkey 的
「检查更新」会比对 `@version` 自动升级，并随 `@require` 的 `?v版本号` 参数一起拉取新词库。

## 升级词库的注意事项

`@require` 的 URL 带缓存参数（`?v0.2.0`）：改了 `locals.js` 之后，
需要同步升主脚本的 `@version` 并更新这个参数，用户脚本才会拉到新词库。

## 已验证范围（2026-12-14）

顶栏下拉菜单、账户菜单、控制台全部子页面（工作区/个人资料/活动记录/日志/密钥/文件/护栏/BYOK/路由/预设/可观测性/分类器/设置/余额/通知/安全/偏好设置）已覆盖翻译。产品名（Ori、BYOK）与供应商名保留原文；Beta 角标保留原文（如「文件 Beta」）；支持只读展示型输入框的整值翻译（如日期范围选择器）与带首尾空白文本节点的分段正则。

首页、/models（筛选器、视图切换、模型卡片标签）、/rankings（分类标签、图表选项）
注入后均正常翻译，SPA 软导航后新内容被观察器实时翻译；主文件与词库分离后通过
7 项集成自测（词典引用、标题翻译、文本节点翻译、中文跳过、长句正则）。

## 许可

GPL-3.0（与参考项目一致）
