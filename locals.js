/*******************************************************************************

    locals.js - 搭配用户脚本 `OpenRouter 中文化插件` 的词条库文件
    Copyright (C) 2026 YuNINIya

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    Home: https://github.com/YuNINIya/openrouter-chinese
*/

var I18N = {};

// 预留：后期按页面类型拆分词典时使用（对齐 github-chinese 的 conf 结构）
I18N.conf = {};

I18N["zh-CN"] = {

    public: { // 公共区域翻译（当前全站共用这一份）

        static: { // 静态词典：必须与页面文本完全一致（区分大小写、含标点与省略号）
        /* ---- 顶部导航 ---- */
        "Skip to content": "跳到正文",
        "Search": "搜索",
        "Models": "模型",
        "Rankings": "排行榜",
        "Docs": "文档",
        "Chat": "对话",
        "Dashboard": "控制台",
        "Sign in": "登录",
        "Sign up": "注册",
        "Log out": "退出登录",
        "Settings": "设置",
        "Switch account": "切换账号",
        "Switch workspace": "切换工作区",

        /* ---- 首页 Hero ---- */
        "The future is multi-model": "未来是多模型的时代",
        "Run all your AI workloads securely on one neutral platform, with the best model at the best intelligence per dollar.":
            "在一个中立平台上安全运行你的所有 AI 工作负载，让每一美元都换来最强的智能。",
        "Get API key": "获取 API 密钥",
        "Use your agent": "使用你的智能体",
        "State of AI 2026 - A study of 3.1 quadrillion tokens.": "2026 AI 发展现状 — 一项基于 3.1 千万亿 Token 的研究。",
        "Read the report": "阅读报告",
        "monthly tokens": "月 Token 处理量",
        "users": "用户",
        "models": "模型",
        "Teams that build on OpenRouter": "基于 OpenRouter 构建的团队",

        /* ---- Models 列表页 ---- */
        "Compare": "对比",
        "Discover Models": "发现模型",
        "Discover": "发现",
        "Search models...": "搜索模型...",
        "Pinned": "已固定",
        "List view": "列表视图",
        "Table view": "表格视图",
        "All": "全部",
        "Text": "文本",
        "Image": "图像",
        "Video": "视频",
        "Audio": "音频",
        "Speech": "语音",
        "Decisions": "决策",
        "Embeddings": "嵌入",
        "Rerank": "重排序",
        "Transcription": "转录",
        "Newest": "最新",
        "All variants": "全部变体",
        "Input modalities": "输入模态",
        "File": "文件",
        "Discounted": "折扣",
        "Context length": "上下文长度",
        "Prompt pricing": "输入定价",
        "Output pricing": "输出定价",
        "Series": "系列",
        "Categories": "分类",
        "Supported parameters": "支持的参数",
        "Distillable": "可蒸馏",
        "Zero data retention": "零数据留存",
        "In-region routing": "区域内路由",
        "Model age": "模型发布时间",
        "Tool calling": "工具调用",
        "Throughput": "吞吐量",
        "Inactive models": "已停用模型",
        "Model authors": "模型作者",
        "Information": "信息",
        "Tokens processed in the last 7 days": "近 7 天处理的 Token 数",
        "Characters transcribed in the last 7 days": "近 7 天转录的字符数",
        "Video generated in the last 7 days": "近 7 天生成的视频数",

        /* ---- 页脚 ---- */
        "Product": "产品",
        "Explore": "探索",
        "Company": "公司",
        "Developer": "开发者",
        "Connect": "社区",
        "Ori": "Ori",              // OpenRouter 新产品名，保持原文
        "Labs": "实验室",
        "Pricing": "定价",
        "Business": "商业方案",
        "Enterprise": "企业版",
        "Apps": "应用",
        "Providers": "供应商",
        "Benchmarks": "基准测试",
        "Tools": "工具",
        "Collections": "合集",
        "Compare all": "全部对比",
        "Works With OR": "兼容 OR",
        "About": "关于",
        "Blog": "博客",
        "Customers": "客户案例",
        "Careers": "加入我们",
        "Privacy": "隐私政策",
        "Terms of Service": "服务条款",
        "Trust Center": "信任中心",
        "Support": "支持",
        "Data": "数据",
        "Brand": "品牌",
        "AI for Progress": "AI 促进进步",
        "Documentation": "开发文档",
        "API Reference": "API 参考",
        "Developer Platform": "开发者平台",
        "Status": "服务状态",
        "AI Site Map": "AI 站点地图",
        "Join the OpenRouter newsletter": "订阅 OpenRouter 新闻通讯",
        "Model usage data, product updates, and research reports. One email each week.":
            "模型用量数据、产品动态和研究报告，每周一封邮件。",
        "Account email": "账户邮箱",
        "Change": "更改",
        "Subscribe": "订阅",
        "Privacy Policy": "隐私政策",
        "Light": "浅色",
        "Dark": "深色",
        "System": "跟随系统",

        /* ---- Rankings 排行榜页 ---- */
        "Top Models": "热门模型",
        "Leaderboard": "排行榜",
        "Top models by task": "按任务查看热门模型",
        "Cost per session": "单次会话成本",
        "Market Share": "市场份额",
        "Open / Closed": "开源 / 闭源",
        "Fastest models": "最快模型",
        "Languages": "语言",
        "Programming": "编程",
        "Domain": "领域",
        "Context Length": "上下文长度",
        "Tool Calls": "工具调用",
        "Images": "图像",
        "Top Apps": "热门应用",
        "Batch": "批处理",
        "Routers": "路由",
        "Chart options": "图表选项",
        "Linear": "线性",
        "Log": "对数",
        /* ---- 顶栏下拉菜单 ---- */
        "All models": "全部模型",
        "Model rankings": "模型排行榜",
        "App rankings": "应用排行榜",
        "Ori <harness>": "Ori <harness>",       // 产品名保留
        "Ori Code": "Ori Code",                 // 产品名保留
        "Ori Intern": "Ori Intern",             // 产品名保留
        "Ori Desktop": "Ori Desktop",           // 产品名保留
        "Waitlist": "候补名单",
        "Account": "账户",
        "Personal": "个人",
        "Theme": "主题",
        "Workspaces": "工作区",
        "Profile": "个人资料",
        "Activity": "活动记录",
        "Logs": "日志",
        "Recent sessions": "最近会话",
        "Credits": "余额",
        "Preferences": "偏好设置",
        "Language": "语言",
        "LanguageBeta": "语言",                  // 菜单项带 Beta 角标时整段文本
        "Beta": "测试版",
        "Sign out": "退出登录",
        "Reset": "重置",
        "View all text models": "查看全部文本模型",
        "Usage data through": "用量数据截至",
        "Weekly usage of models across OpenRouter": "OpenRouter 全站模型每周用量",
        "Compare the most popular models on OpenRouter": "对比 OpenRouter 上最受欢迎的模型",
        "Live LLM rankings by real-world usage. Models are ranked by tokens processed through the OpenRouter API by millions of developers.":
            "基于真实使用的大模型实时排行榜。模型按数百万开发者经 OpenRouter API 处理的 Token 数排序。",
        "View all text models": "查看全部文本模型",
        "View all benchmarks": "查看全部基准测试",
        "AI Model Rankings": "AI 模型排行榜",
        },

        regexp: [ // 正则规则：[正则, 替换文本]，按顺序匹配第一条命中即停
        // 订阅须知长句（页面实际文本可能带尾部隐私政策链接，按开头整段匹配）
        [/^By subscribing you agree to receive the OpenRouter newsletter[\s\S]*$/, "订阅即表示你同意接收 OpenRouter 新闻通讯：模型用量数据、产品动态和研究报告，约每周一封。可随时通过邮件中的链接退订。"],
        // Models 页浏览器标题
        [/^Compare AI Models: Pricing, Context & Benchmarks \| OpenRouter$/, "对比 AI 模型：定价、上下文与基准测试 | OpenRouter"],
        // Rankings 页浏览器标题
        [/^LLM Rankings \| OpenRouter$/, "大模型排行榜 | OpenRouter"],    ],

        title: { // 浏览器标题翻译
            static: {
                "OpenRouter": "OpenRouter", // 品牌名保持原文，占位方便后期加词条
            },
            regexp: [
                [/^Compare AI Models: Pricing, Context & Benchmarks \| OpenRouter$/, "对比 AI 模型：定价、上下文与基准测试 | OpenRouter"],
                [/^LLM Rankings \| OpenRouter$/, "大模型排行榜 | OpenRouter"],
            ],
        },
    },
};
