// ==UserScript==
// @name         OpenRouter 中文化插件（模板版）
// @namespace    https://github.com/your-name/openrouter-chinese
// @description  中文化 OpenRouter (openrouter.ai) 界面的部分菜单及内容。架构参考 maboloshi/github-chinese 项目。
// @version      0.1.0
// @author       your-name
// @license      GPL-3.0
// @match        https://openrouter.ai/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

/**
 * OpenRouter 中文化插件 —— 最简模板
 *
 * 架构（参考 github-chinese，做了大幅精简）：
 *   1. 静态词典：英文整句/单词 -> 中文，精确匹配，优先级最高
 *   2. 正则规则：处理含动态内容的句子（标题、长句等）
 *   3. 全量遍历：页面加载后遍历一次 document.body
 *   4. MutationObserver：OpenRouter 是 Next.js SPA，路由切换/动态渲染
 *      产生的 DOM 增量由观察器实时翻译
 *   5. title 翻译：每次 DOM 变化后顺手检查 document.title
 *
 * 后期扩充：往 PUBLIC_STATIC 里加 "English": "中文" 即可；
 * 动态句子往 PUBLIC_REGEXP 里加 [正则, 替换] 。
 */

(function (window, document) {
    'use strict';

    /* =========================== 词库 =========================== */

    // 静态词典：必须与页面文本完全一致（区分大小写、含标点与省略号）
    const PUBLIC_STATIC = {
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
        "View all text models": "查看全部文本模型",
        "Usage data through": "用量数据截至",
        "Weekly usage of models across OpenRouter": "OpenRouter 全站模型每周用量",
        "Compare the most popular models on OpenRouter": "对比 OpenRouter 上最受欢迎的模型",
        "Live LLM rankings by real-world usage. Models are ranked by tokens processed through the OpenRouter API by millions of developers.":
            "基于真实使用的大模型实时排行榜。模型按数百万开发者经 OpenRouter API 处理的 Token 数排序。",
    };

    // 正则规则：[正则, 替换文本]，按顺序匹配第一条命中即停
    const PUBLIC_REGEXP = [
        // 订阅须知长句（页面实际文本可能带尾部隐私政策链接，按开头整段匹配）
        [/^By subscribing you agree to receive the OpenRouter newsletter[\s\S]*$/, "订阅即表示你同意接收 OpenRouter 新闻通讯：模型用量数据、产品动态和研究报告，约每周一封。可随时通过邮件中的链接退订。"],
        // Models 页浏览器标题
        [/^Compare AI Models: Pricing, Context & Benchmarks \| OpenRouter$/, "对比 AI 模型：定价、上下文与基准测试 | OpenRouter"],
        // Rankings 页浏览器标题
        [/^LLM Rankings \| OpenRouter$/, "大模型排行榜 | OpenRouter"],
    ];

    // 页面标题词典（document.title 精确匹配）
    const TITLE_STATIC = {
        "OpenRouter": "OpenRouter", // 品牌名保持原文，占位方便后期加词条
    };

    /* =========================== 翻译核心 =========================== */

    const CN_RE = /[\u4e00-\u9fff]/; // 含中文的文本直接跳过，防止重复处理与死循环

    // 查一次翻译：先静态词典精确匹配，再走正则规则
    function lookup(text) {
        if (Object.prototype.hasOwnProperty.call(PUBLIC_STATIC, text)) {
            return PUBLIC_STATIC[text];
        }
        for (const [pattern, replacement] of PUBLIC_REGEXP) {
            if (pattern.test(text)) return text.replace(pattern, replacement);
        }
        return null;
    }

    // 翻译一个文本节点
    function transTextNode(node) {
        const text = node.nodeValue;
        if (!text || !text.trim() || CN_RE.test(text)) return;
        const zh = lookup(text);
        if (zh !== null && zh !== text) node.nodeValue = zh;
    }

    // 翻译元素上的属性（placeholder、aria-label）
    function transAttrs(el) {
        for (const attr of ["placeholder", "aria-label"]) {
            const val = el.getAttribute && el.getAttribute(attr);
            if (!val || CN_RE.test(val)) continue;
            const zh = lookup(val);
            if (zh !== null && zh !== val) el.setAttribute(attr, zh);
        }
    }

    // 递归遍历节点树
    function traverseNode(node) {
        if (!node) return;
        if (node.nodeType === Node.TEXT_NODE) {
            transTextNode(node);
            return;
        }
        if (node.nodeType !== Node.ELEMENT_NODE) return;
        // 不进入代码块等应保持原文的区域
        if (node.matches && node.matches("pre, code, .notranslate")) return;
        transAttrs(node);
        for (const child of node.childNodes) traverseNode(child);
    }

    // 翻译页面标题
    function transTitle() {
        const title = document.title;
        if (!title || CN_RE.test(title)) return;
        if (Object.prototype.hasOwnProperty.call(TITLE_STATIC, title)) {
            document.title = TITLE_STATIC[title];
            return;
        }
        for (const [pattern, replacement] of PUBLIC_REGEXP) {
            if (pattern.test(title)) {
                document.title = title.replace(pattern, replacement);
                return;
            }
        }
    }

    /* =========================== 观察器与入口 =========================== */

    let scheduled = false;

    function scheduleWork(mutations) {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
            scheduled = false;
            applyMutations(mutations);
        });
    }

    function applyMutations(mutations) {
        for (const m of mutations) {
            if (m.type === "childList") {
                for (const n of m.addedNodes) {
                    if (n.nodeType === Node.ELEMENT_NODE && n === document.body) continue;
                    traverseNode(n);
                }
            } else if (m.type === "characterData") {
                transTextNode(m.target);
            } else if (m.type === "attributes") {
                transAttrs(m.target);
            }
        }
        transTitle();
    }

    function start() {
        // 首次全量翻译
        traverseNode(document.body);
        transTitle();

        const observer = new MutationObserver((mutations) => scheduleWork(mutations));
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: ["placeholder", "aria-label"],
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start, { once: true });
    } else {
        start();
    }
})(window, document);
