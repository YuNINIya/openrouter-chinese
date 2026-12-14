// ==UserScript==
// @name         OpenRouter 中文化插件
// @namespace    https://github.com/YuNINIya/openrouter-chinese
// @description  中文化 OpenRouter (openrouter.ai) 界面的部分菜单及内容。架构参考 maboloshi/github-chinese 项目。
// @version      0.3.5
// @author       YuNINIya
// @license      GPL-3.0
// @match        https://openrouter.ai/*
// @require      https://raw.githubusercontent.com/YuNINIya/openrouter-chinese/main/locals.js?v0.3.5
// @updateURL    https://raw.githubusercontent.com/YuNINIya/openrouter-chinese/main/openrouter-chinese.user.js
// @downloadURL  https://raw.githubusercontent.com/YuNINIya/openrouter-chinese/main/openrouter-chinese.user.js
// @run-at       document-idle
// @grant        none
// ==/UserScript==

/**
 * OpenRouter 中文化插件 —— 主脚本（逻辑部分）
 *
 * 词库在独立的 locals.js 中（通过 @require 引入），本文件只负责翻译逻辑：
 *   1. 静态词典：英文整句/单词 -> 中文，精确匹配，优先级最高
 *   2. 正则规则：处理含动态内容的句子（标题、长句等）
 *   3. 全量遍历：页面加载后遍历一次 document.body
 *   4. MutationObserver：OpenRouter 是 Next.js SPA，路由切换/动态渲染
 *      产生的 DOM 增量由观察器实时翻译
 *   5. title 翻译：每次 DOM 变化后顺手检查 document.title
 *
 * 后期扩充：词条只改 locals.js（I18N["zh-CN"].public.static / regexp）；
 * 本文件一般不动。注意 @require 的 URL 带 ?v版本号 缓存参数，升级词库时
 * 需同步升主脚本 @version 并更新该参数。
 */

(function (window, document) {
    'use strict';

    /* =========================== 翻译核心 =========================== */

    const CN_RE = /[\u4e00-\u9fff]/; // 含中文的文本直接跳过，防止重复处理与死循环

    // 查一次翻译：先静态词典精确匹配，再走正则规则
    function lookup(text) {
        if (Object.prototype.hasOwnProperty.call(I18N["zh-CN"].public.static, text)) {
            return I18N["zh-CN"].public.static[text];
        }
        for (const [pattern, replacement] of I18N["zh-CN"].public.regexp) {
            if (pattern.test(text)) return text.replace(pattern, replacement);
        }
        return null;
    }

    // 元素级聚合翻译：React 常把一句话拆成多个文本节点（如 "View all " + "text" + " models"），
    // 单节点匹配命中不了。对"只含文本子节点"的元素，用整段 textContent 查词典，
    // 命中则写入第一个文本节点、清空其余（仅静态词典，正则不在此层做，避免误替换）。
    function transElementAggregated(el) {
        if (el.childNodes.length === 0) return;
        for (const child of el.childNodes) {
            if (child.nodeType === Node.ELEMENT_NODE) return; // 混有元素子节点，不聚合
        }
        const text = el.textContent;
        if (!text || !text.trim() || CN_RE.test(text)) return;
        const dict = I18N["zh-CN"].public.static;
        let zh = null;
        if (Object.prototype.hasOwnProperty.call(dict, text)) {
            zh = dict[text];
        } else {
            // 正则兜底：处理"词条+角标"聚合与含动态数字的形态（如 "$1 个会话"）
            const rules = I18N["zh-CN"].public.regexp || [];
            for (const [pattern, replacement] of rules) {
                if (pattern.test(text)) { zh = text.replace(pattern, replacement); break; }
            }
        }
        if (zh === null) return;
        let first = true;
        for (const child of el.childNodes) {
            if (child.nodeType === Node.TEXT_NODE) {
                child.nodeValue = first ? zh : "";
                first = false;
            }
        }
    }

    // 翻译一个文本节点：带首尾空格的节点按 trim 后查词典，替换时保留空格
    function transTextNode(node) {
        const text = node.nodeValue;
        if (!text || !text.trim() || CN_RE.test(text)) return;
        let zh = lookup(text);
        if (zh === null) {
            const lead = text.match(/^\s*/)[0];
            const trail = text.match(/\s*$/)[0];
            const trimmed = lookup(text.trim());
            if (trimmed !== null) zh = lead + trimmed + trail;
        }
        if (zh !== null && zh !== text) node.nodeValue = zh;
    }

    // 翻译元素上的属性（placeholder、aria-label；input.value 仅整值命中词典时替换）
    function transAttrs(el) {
        for (const attr of ["placeholder", "aria-label"]) {
            const val = el.getAttribute && el.getAttribute(attr);
            if (!val || CN_RE.test(val)) continue;
            const zh = lookup(val);
            if (zh !== null && zh !== val) el.setAttribute(attr, zh);
        }
        // 只读展示型 input（如日期范围选择器）的 value：仅当整值精确命中静态词典才替换，
        // 不走正则，避免改坏用户正在输入的内容
        if (el.tagName === "INPUT" && el.readOnly && el.value && !CN_RE.test(el.value)) {
            const dict = I18N["zh-CN"].public.static;
            if (Object.prototype.hasOwnProperty.call(dict, el.value)) el.value = dict[el.value];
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
        transElementAggregated(node);
        for (const child of node.childNodes) traverseNode(child);
    }

    // 翻译页面标题（标题词典与标题正则分开维护）
    function transTitle() {
        const title = document.title;
        if (!title || CN_RE.test(title)) return;
        const conf = I18N["zh-CN"].public.title || {};
        if (conf.static && Object.prototype.hasOwnProperty.call(conf.static, title)) {
            document.title = conf.static[title];
            return;
        }
        if (conf.regexp) {
            for (const [pattern, replacement] of conf.regexp) {
                if (pattern.test(title)) {
                    document.title = title.replace(pattern, replacement);
                    return;
                }
            }
        }
    }

    /* =========================== 观察器与入口 =========================== */

    let scheduled = false;

    /*
     * 增量策略（与 github-chinese 一致的防漏译取舍）：
     * observer 回调只做"去抖排队"，真正的翻译在 rAF 里对 body 做一次全量重扫。
     * 原因：软导航时 React 常在同一帧内连续多批渲染，若只处理回调携带的那批
     * mutations 快照，同帧后续批次会漏译；全量重扫牺牲少量性能换取零漏译，
     * 且含中文节点会被跳过，成本可控。
     */
    function scheduleWork() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
            scheduled = false;
            traverseNode(document.body);
            transTitle();
        });
    }

    function start() {
        // 首次全量翻译
        traverseNode(document.body);
        transTitle();

        const observer = new MutationObserver(() => scheduleWork());
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: ["placeholder", "aria-label", "value"],
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start, { once: true });
    } else {
        start();
    }
})(window, document);
