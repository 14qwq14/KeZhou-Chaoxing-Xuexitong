// ==UserScript==
// @name         超星学习通AI助手
// @namespace    https://github.com/14qwq14/KeZhou
// @homepageURL  https://github.com/14qwq14/Chaoxing-Xuexitong-AI-Assistant
// @version      2.2.4
// @author       fysh
// @description  支持超星学习通课程视频动态倍速、章节切换及通过本地服务进行 AI 辅助练习。
// @icon         https://www.google.com/s2/favicons?domain=chaoxing.com
// @match        *://*.chaoxing.com/*
// @match        *://*.edu.cn/*
// @match        *://*.nbdlib.cn/*
// @match        *://*.hnsyu.net/*
// @match        *://*.gdhkmooc.com/*
// @require      https://cdn.staticfile.org/vue/3.3.4/vue.global.prod.js
// @require      https://cdn.staticfile.org/vue-demi/0.14.0/index.iife.min.js
// @require      https://cdn.staticfile.org/element-plus-icons-vue/2.1.0/global.iife.min.js
// @require      data:application/javascript,window.Vue%3DVue%3B
// @require      https://cdn.staticfile.org/pinia/2.1.6/pinia.iife.prod.js
// @require      https://cdn.staticfile.org/element-plus/2.3.12/index.full.min.js
// @require      https://cdn.staticfile.org/blueimp-md5/2.19.0/js/md5.min.js
// @require      https://cdn.staticfile.org/jquery/3.7.1/jquery.min.js
// @resource     element-plus  https://cdn.staticfile.org/element-plus/2.3.12/index.css
// @resource     ttf           https://www.forestpolice.org/ttf/2.0/table.json
// @connect      cx.icodef.com
// @connect      tk.enncy.cn
// @connect      api.muketool.com
// @connect      api.tikuhai.com
// @connect      api.openai.com
// @connect      api.deepseek.com
// @connect      dashscope.aliyuncs.com
// @connect      api-inference.modelscope.cn
// @connect      open.bigmodel.cn
// @connect      *
// @grant        GM_addStyle
// @grant        GM_getResourceText
// @grant        GM_getValue
// @grant        GM_info
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @noframes
// @connect      localhost
// @connect      127.0.0.1
// @run-at       document-end
// @antifeature  payment  脚本存在第三方答题接口付费功能
// ==/UserScript==

(function () {
  if (window.self !== window.top) return;
  const page = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
  if (page.__chaoxingQuizfixActive) return;
  page.__chaoxingQuizfixActive = true;


(t=>{if(typeof GM_addStyle==="function"){GM_addStyle(t);return}const i=document.createElement("style");i.textContent=t,document.head.append(i)})(" @keyframes pulse { 0% { transform: scale(1); } 50% { transform: scale(1.05); } 100% { transform: scale(1); } } .dialog-footer button[data-v-6ed29f7f]:first-child{margin-right:10px}#csbutton[data-v-6ed29f7f]{position:fixed;bottom:20px;right:20px;z-index:99999;transition:all 0.3s ease;box-shadow: 0 4px 8px rgba(0,0,0,0.1);border-radius: 50%;width: 50px;height: 50px;display: flex;align-items: center;justify-content: center;}#csbutton[data-v-6ed29f7f]:hover{transform: scale(1.1);box-shadow: 0 6px 12px rgba(0,0,0,0.15);}#zeokdjg[data-v-c3c6b09f]{position:fixed;left:10px;bottom:50vh;z-index:9999;cursor:grab;touch-action:none;user-select:none;color:#397e1b;transition:box-shadow 0.2s ease;background: rgba(255,255,255,0.95);backdrop-filter: blur(10px);border-radius: 20px;padding: 10px 20px;box-shadow: 0 4px 12px rgba(0,0,0,0.15);display: flex;align-items: center;gap: 8px;}.question_btn[data-v-c3c6b09f]{width:40px;height:40px;border-radius:10px;margin:5px;transition: all 0.2s ease;font-weight: 600;box-shadow: 0 2px 4px rgba(0,0,0,0.1);}.question_btn[data-v-c3c6b09f]:hover{transform: translateY(-2px);box-shadow: 0 4px 8px rgba(0,0,0,0.15);}.question_btn[data-v-c3c6b09f].primary{background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);color: white;}.question_btn[data-v-c3c6b09f].danger{background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);color: white;}.question_btn[data-v-c3c6b09f].info{background: linear-gradient(135deg, #d299c2 0%, #fef9d7 100%);color: #333;}#zeokdjg[data-v-c3c6b09f]:hover{box-shadow: 0 6px 16px rgba(0,0,0,0.2);}.question_div[data-v-c3c6b09f]{height:200px}.question_ti[data-v-c3c6b09f]{margin:10px 0 20px;font-weight: 600;}.cx_log[data-v-c3c6b09f]{margin:2px 0;padding: 4px 8px;border-radius: 4px;transition: background 0.2s ease;}.cx_log[data-v-c3c6b09f]:hover{background: rgba(0,0,0,0.05);}.status_log[data-v-c3c6b09f]{margin-top:10px}.dialog-footer button[data-v-c3c6b09f]:first-child{margin-right:10px}#askbutton[data-v-c3c6b09f]{position:fixed;bottom:20px;right:20px;z-index:99999}.el-dialog[data-v-6ed29f7f], .el-dialog[data-v-c3c6b09f]{border-radius: 12px;box-shadow: 0 8px 32px rgba(0,0,0,0.2);overflow: hidden;}.el-dialog__header[data-v-6ed29f7f], .el-dialog__header[data-v-c3c6b09f]{background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);color: white;}.el-dialog__title[data-v-6ed29f7f], .el-dialog__title[data-v-c3c6b09f]{color: white;font-weight: 600;}.el-dialog__body[data-v-6ed29f7f], .el-dialog__body[data-v-c3c6b09f]{padding: 24px;}.el-tabs__item[data-v-6ed29f7f]:hover, .el-tabs__item[data-v-c3c6b09f]:hover{color: #667eea !important;}.el-tabs__item.is-active[data-v-6ed29f7f], .el-tabs__item.is-active[data-v-c3c6b09f]{color: #667eea !important;font-weight: 600;}.el-card[data-v-c3c6b09f]{border-radius: 12px;box-shadow: 0 4px 12px rgba(0,0,0,0.1);transition: all 0.3s ease;}.el-card[data-v-c3c6b09f]:hover{transform: translateY(-2px);box-shadow: 0 6px 16px rgba(0,0,0,0.15);}.el-alert[data-v-c3c6b09f]{border-radius: 12px;margin-bottom: 16px;}.el-tag[data-v-c3c6b09f]{border-radius: 8px;background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);color: white;border: none;padding: 6px 14px;font-weight: 500;}.el-button[data-v-c3c6b09f]{border-radius: 8px;transition: all 0.2s ease;}.el-button[data-v-c3c6b09f]:hover{transform: translateY(-1px);box-shadow: 0 4px 8px rgba(0,0,0,0.1);}.el-scrollbar[data-v-c3c6b09f]{border-radius: 8px;}.el-divider[data-v-c3c6b09f]{margin: 16px 0;}.el-tabs__nav-wrap::after[data-v-c3c6b09f]{height: 2px;}.el-tabs__active-bar[data-v-c3c6b09f]{height: 3px;background: linear-gradient(90deg, #409eff 0%, #67c23a 100%);}");

(async function (vue, pinia$1, ElementPlus, md5, $$1) {
  'use strict';

  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => {
    __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
    return value;
  };
  ((e) => {
    const t = GM_getResourceText(e);
    GM_addStyle(t);
  })("element-plus");
  var _GM_getResourceText = (() => "undefined" != typeof GM_getResourceText ? GM_getResourceText : void 0)(), _GM_getValue = (() => "undefined" != typeof GM_getValue ? GM_getValue : void 0)(), _GM_info = (() => "undefined" != typeof GM_info ? GM_info : void 0)(), _GM_setValue = (() => "undefined" != typeof GM_setValue ? GM_setValue : void 0)(), _GM_xmlhttpRequest = (() => "undefined" != typeof GM_xmlhttpRequest ? GM_xmlhttpRequest : void 0)(), _unsafeWindow = (() => "undefined" != typeof unsafeWindow ? unsafeWindow : void 0)();
  let quizfixSavedConfig;
  try { quizfixSavedConfig = await Promise.resolve(_GM_getValue("config")); }
  catch (_) { quizfixSavedConfig = {}; }
  const getConfig = () => normalizeLocalConfig(quizfixSavedConfig, defaultConfig$1), defaultConfig$1 = { backendUrl: "http://127.0.0.1:3000/search", debugger: false, autoAnswer: true, autoVideo: true, videoSpeed: 1, videoMax: false, autoJump: true, autoSubmit: false, thtoken: "", yztoken: "", gptKey: "", gptModel: "gpt-3.5-turbo", gpt: false, gptType: ["0", "1", "2", "3", "4", "5", "6", "7"], interval: 3, answerInterval: 3, allQuestionsAtOnce: true, answerConcurrency: 3, minAccuracy: 0.8, autoExam: true, hideExam: false, notice: "本脚本仅供学习交流使用，严禁用于商业用途，否则后果自负！", useLLM: false, llmApiUrl: "", llmApiKey: "", llmModel: "gpt-3.5-turbo" }, userConfig = [{ name: "base", label: "基础配置", config: [{ name: "interval", label: "通用间隔(秒)", type: "number", value: defaultConfig$1.interval, desc: "通用间隔，用于脚本运行切换" }, { name: "answerInterval", label: "答题间隔(秒)", type: "number", value: defaultConfig$1.answerInterval, desc: "控制答题速度" }] }, { name: "llm", label: "大模型配置", config: [{ name: "useLLM", label: "启用大模型答题", type: "switch", value: defaultConfig$1.useLLM, desc: "开启后，优先使用大模型生成答案" }, { name: "llmApiUrl", label: "大模型API地址", type: "input", value: defaultConfig$1.llmApiUrl, desc: "例如: https://api.openai.com/v1/chat/completions" }, { name: "llmApiKey", label: "大模型API密钥", type: "input", value: defaultConfig$1.llmApiKey, desc: "填写您的API Key" }, { name: "llmModel", label: "大模型名称", type: "input", value: defaultConfig$1.llmModel, desc: "例如: gpt-3.5-turbo, gpt-4等" }] }, { name: "chapter", label: "章节配置", config: [{ name: "autoAnswer", label: "自动答题", type: "switch", value: defaultConfig$1.autoAnswer, desc: "开启后，会自动答题" }, { name: "autoVideo", label: "自动视频", type: "switch", value: defaultConfig$1.autoVideo, desc: "开启后，会自动观看视频" }, { name: "autoJump", label: "自动切换", type: "switch", value: defaultConfig$1.autoVideo, desc: "开启后，会自动切换章节" }, { name: "autoSubmit", label: "自动提交", type: "switch", value: defaultConfig$1.autoSubmit, desc: "开启后，会自动提交答案" }, { name: "minAccuracy", label: "最低正确率", type: "input", value: defaultConfig$1.minAccuracy, desc: "不满足最低正确率则不会自动提交答案" }] }, { name: "exam", label: "作业/考试配置", config: [{ name: "autoExam", label: "考试自动切换", type: "switch", value: defaultConfig$1.autoExam, desc: "开启后，会考试会自动切换" }] }], useformStore = pinia$1.defineStore({ id: "formstore", state: () => ({ forminput: getConfig(), dialogV: false, activeName: "base" }), actions: { saveConfig(forminput) {
    quizfixSavedConfig = normalizeLocalConfig(forminput, defaultConfig$1);
    _GM_setValue("config", quizfixSavedConfig);
  } } });
  var export_helper_default = (sfc, props) => {
    let target = sfc.__vccOpts || sfc;
    for (let [key, val] of props)
      target[key] = val;
    return target;
  }, aim_vue_vue_type_script_lang_default = { name: "Aim" }, _hoisted_12$1 = { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 1024 1024" }, _hoisted_42 = [vue.createElementVNode("path", { fill: "currentColor", d: "M512 896a384 384 0 1 0 0-768 384 384 0 0 0 0 768zm0 64a448 448 0 1 1 0-896 448 448 0 0 1 0 896z" }, null, -1), vue.createElementVNode("path", { fill: "currentColor", d: "M512 96a32 32 0 0 1 32 32v192a32 32 0 0 1-64 0V128a32 32 0 0 1 32-32zm0 576a32 32 0 0 1 32 32v192a32 32 0 1 1-64 0V704a32 32 0 0 1 32-32zM96 512a32 32 0 0 1 32-32h192a32 32 0 0 1 0 64H128a32 32 0 0 1-32-32zm576 0a32 32 0 0 1 32-32h192a32 32 0 1 1 0 64H704a32 32 0 0 1-32-32z" }, null, -1)];
  var aim_default = export_helper_default(aim_vue_vue_type_script_lang_default, [["render", function(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("svg", _hoisted_12$1, _hoisted_42);
  }], ["__file", "aim.vue"]]), setting_vue_vue_type_script_lang_default = { name: "Setting" }, _hoisted_1231 = { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 1024 1024" }, _hoisted_3230 = [vue.createElementVNode("path", { fill: "currentColor", d: "M600.704 64a32 32 0 0 1 30.464 22.208l35.2 109.376c14.784 7.232 28.928 15.36 42.432 24.512l112.384-24.192a32 32 0 0 1 34.432 15.36L944.32 364.8a32 32 0 0 1-4.032 37.504l-77.12 85.12a357.12 357.12 0 0 1 0 49.024l77.12 85.248a32 32 0 0 1 4.032 37.504l-88.704 153.6a32 32 0 0 1-34.432 15.296L708.8 803.904c-13.44 9.088-27.648 17.28-42.368 24.512l-35.264 109.376A32 32 0 0 1 600.704 960H423.296a32 32 0 0 1-30.464-22.208L357.696 828.48a351.616 351.616 0 0 1-42.56-24.64l-112.32 24.256a32 32 0 0 1-34.432-15.36L79.68 659.2a32 32 0 0 1 4.032-37.504l77.12-85.248a357.12 357.12 0 0 1 0-48.896l-77.12-85.248A32 32 0 0 1 79.68 364.8l88.704-153.6a32 32 0 0 1 34.432-15.296l112.32 24.256c13.568-9.152 27.776-17.408 42.56-24.64l35.2-109.312A32 32 0 0 1 423.232 64H600.64zm-23.424 64H446.72l-36.352 113.088-24.512 11.968a294.113 294.113 0 0 0-34.816 20.096l-22.656 15.36-116.224-25.088-65.28 113.152 79.68 88.192-1.92 27.136a293.12 293.12 0 0 0 0 40.192l1.92 27.136-79.808 88.192 65.344 113.152 116.224-25.024 22.656 15.296a294.113 294.113 0 0 0 34.816 20.096l24.512 11.968L446.72 896h130.688l36.48-113.152 24.448-11.904a288.282 288.282 0 0 0 34.752-20.096l22.592-15.296 116.288 25.024 65.28-113.152-79.744-88.192 1.92-27.136a293.12 293.12 0 0 0 0-40.256l-1.92-27.136 79.808-88.128-65.344-113.152-116.288 24.96-22.592-15.232a287.616 287.616 0 0 0-34.752-20.096l-24.448-11.904L577.344 128zM512 320a192 192 0 1 1 0 384 192 192 0 0 1 0-384zm0 64a128 128 0 1 0 0 256 128 128 0 0 0 0-256z" }, null, -1)];
  var setting_default = export_helper_default(setting_vue_vue_type_script_lang_default, [["render", function(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("svg", _hoisted_1231, _hoisted_3230);
  }], ["__file", "setting.vue"]]);
  // ==== added: utilities for retry, logging, and caching ====
  const shouldDebug = () => {
    try { const cfg = getConfig(); return !!cfg && !!cfg.debugger; } catch (_) { return false; }
  };
  const maskKey = (key) => {
    if (!key || typeof key !== "string") return "";
    if (key.length <= 8) return key.slice(0, 2) + "***";
    return key.slice(0, 4) + "***" + key.slice(-3);
  };
  // 改进的重试机制，支持更灵活的配置
  async function withRetry(fn, { retries = 3, baseDelayMs = 1000, maxDelayMs = 10000, exponentialBase = 2 } = {}) {
    let lastErr;
    for (let i = 0; i <= retries; i++) {
      try {
        return await fn();
      } catch (e) {
        lastErr = e;
        // 如果是最后一次重试，直接抛出错误
        if (i === retries) break;

        // 计算延迟时间，支持指数退避和最大延迟限制
        const delay = Math.min(baseDelayMs * Math.pow(exponentialBase, i), maxDelayMs);
        // 添加随机抖动避免惊群效应
        const jitter = Math.random() * 0.1 * delay;
        await new Promise(r => setTimeout(r, delay + jitter));
      }
    }
    throw lastErr;
  }
  // 基于题目数据生成稳定缓存 key（题干+选项+题型）
  function getAnswerCacheKey(md5, questionData) {
    try {
      const payload = {
        q: questionData && questionData.question || "",
        o: questionData && questionData.options || [],
        t: questionData && questionData.type || ""
      };
      return md5(JSON.stringify(payload));
    } catch (_) {
      return "";
    }
  }
  // ============ 优化3：增强的缓存机制，支持置信度、访问次数和来源追踪 ============
  // 缓存统计信息
  const cacheStats = {
    hits: 0,
    misses: 0,
    total: 0,
    getHitRate() {
      return this.total > 0 ? (this.hits / this.total * 100).toFixed(2) : 0;
    }
  };

  /**
   * 获取缓存的答案，增加访问次数和置信度检查
   * @param {string} key - 缓存键
   * @param {number} minConfidence - 最小置信度阈值（0-1），默认0.7
   * @returns {object|undefined} - 缓存项或undefined
   */
  function getCachedAnswer(key, minConfidence = 0.7) {
    try {
      cacheStats.total++;
      const cache = _GM_getValue("answerCache") || {};
      const item = cache[key];
      if (!item) {
        cacheStats.misses++;
        return undefined;
      }

      // 检查是否过期（默认缓存1小时）
      const now = Date.now();
      const ttl = item.ttl || 3600000; // 1小时
      if (now - item.timestamp > ttl) {
        // 过期则删除
        delete cache[key];
        _GM_setValue("answerCache", cache);
        cacheStats.misses++;
        return undefined;
      }

      // 检查置信度是否满足要求
      const confidence = item.confidence || 0.8; // 默认置信度0.8
      if (confidence < minConfidence) {
        shouldDebug() && console.log("⚠️ 缓存置信度不足", { key, confidence, minConfidence });
        cacheStats.misses++;
        return undefined;
      }

      // 更新访问信息
      item.accessCount = (item.accessCount || 0) + 1;
      item.lastAccess = now;
      cache[key] = item;
      _GM_setValue("answerCache", cache);

      cacheStats.hits++;
      shouldDebug() && console.log("✅ 缓存命中", {
        key,
        confidence: confidence.toFixed(2),
        accessCount: item.accessCount,
        age: Math.floor((now - item.timestamp) / 1000) + 's',
        hitRate: cacheStats.getHitRate() + '%'
      });

      return item;
    } catch (_) {
      cacheStats.misses++;
      return undefined;
    }
  }

  /**
   * 设置缓存答案，支持置信度、来源和访问次数
   * @param {string} key - 缓存键
   * @param {string|array} value - 答案值
   * @param {number} ttl - 过期时间（毫秒）
   * @param {number} confidence - 答案置信度（0-1）
   * @param {string} source - 答案来源
   */
  function setCachedAnswer(key, value, ttl = 3600000, confidence = 0.8, source = "unknown") {
    try {
      if (!key) return;
      const cache = _GM_getValue("answerCache") || {};

      // 提高缓存容量上限（优化后支持更多缓存）
      const maxCacheSize = 200;
      const keys = Object.keys(cache);
      if (keys.length >= maxCacheSize) {
        // 智能删除策略：优先删除低置信度、低访问次数、较旧的缓存项
        const sortedKeys = keys.sort((a, b) => {
          const itemA = cache[a];
          const itemB = cache[b];
          const scoreA = (itemA.confidence || 0.5) * (itemA.accessCount || 1) - (Date.now() - itemA.timestamp) / 3600000;
          const scoreB = (itemB.confidence || 0.5) * (itemB.accessCount || 1) - (Date.now() - itemB.timestamp) / 3600000;
          return scoreA - scoreB; // 分数低的优先删除
        });
        // 删除最低分的10%缓存项
        const deleteCount = Math.max(1, Math.floor(maxCacheSize * 0.1));
        for (let i = 0; i < deleteCount; i++) {
          delete cache[sortedKeys[i]];
        }
      }

      // 如果已有缓存，检查是否需要更新（置信度更高则更新）
      const existingItem = cache[key];
      if (existingItem) {
        const existingConfidence = existingItem.confidence || 0.5;
        if (confidence < existingConfidence) {
          shouldDebug() && console.log("⚠️ 新缓存置信度较低，保持原缓存", {
            key,
            existingConfidence: existingConfidence.toFixed(2),
            newConfidence: confidence.toFixed(2)
          });
          return;
        }
      }

      cache[key] = {
        value: value,
        timestamp: Date.now(),
        ttl: ttl,
        confidence: Math.min(1.0, Math.max(0.0, confidence)), // 限制在0-1范围
        source: source,
        accessCount: existingItem ? existingItem.accessCount : 0,
        lastAccess: Date.now()
      };
      _GM_setValue("answerCache", cache);

      shouldDebug() && console.log("💾 缓存已保存", {
        key,
        confidence: confidence.toFixed(2),
        source,
        ttl: (ttl / 1000) + 's'
      });
    } catch (_) { /* ignore */ }
  }

  /**
   * 获取缓存统计信息（供UI显示）
   */
  function getCacheStats() {
    try {
      const cache = _GM_getValue("answerCache") || {};
      const keys = Object.keys(cache);
      const now = Date.now();

      const stats = {
        totalItems: keys.length,
        hits: cacheStats.hits,
        misses: cacheStats.misses,
        hitRate: cacheStats.getHitRate(),
        avgConfidence: 0,
        topSources: {}
      };

      if (keys.length > 0) {
        let totalConfidence = 0;
        keys.forEach(key => {
          const item = cache[key];
          totalConfidence += item.confidence || 0.8;
          const source = item.source || "unknown";
          stats.topSources[source] = (stats.topSources[source] || 0) + 1;
        });
        stats.avgConfidence = (totalConfidence / keys.length).toFixed(2);
      }

      return stats;
    } catch (_) {
      return { totalItems: 0, hits: 0, misses: 0, hitRate: 0, avgConfidence: 0, topSources: {} };
    }
  }
  // ============ 优化3结束 ============
  // ==== end added utilities ====

  // ============ 优化4：答案匹配逻辑增强 ============
  /**
   * 计算两个字符串的Levenshtein距离（编辑距离）
   * @param {string} str1 - 第一个字符串
   * @param {string} str2 - 第二个字符串
   * @returns {number} - 编辑距离
   */
  function levenshteinDistance(str1, str2) {
    const len1 = str1.length;
    const len2 = str2.length;

    if (len1 === 0) return len2;
    if (len2 === 0) return len1;

    const matrix = Array(len1 + 1).fill(null).map(() => Array(len2 + 1).fill(0));

    for (let i = 0; i <= len1; i++) matrix[i][0] = i;
    for (let j = 0; j <= len2; j++) matrix[0][j] = j;

    for (let i = 1; i <= len1; i++) {
      for (let j = 1; j <= len2; j++) {
        const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,      // 删除
          matrix[i][j - 1] + 1,      // 插入
          matrix[i - 1][j - 1] + cost // 替换
        );
      }
    }

    return matrix[len1][len2];
  }

  /**
   * 计算两个字符串的相似度（0-1）
   * @param {string} str1 - 第一个字符串
   * @param {string} str2 - 第二个字符串
   * @returns {number} - 相似度（0-1）
   */
  function stringSimilarity(str1, str2) {
    if (!str1 || !str2) return 0;
    if (str1 === str2) return 1.0;

    const maxLen = Math.max(str1.length, str2.length);
    if (maxLen === 0) return 1.0;

    const distance = levenshteinDistance(str1, str2);
    return 1.0 - (distance / maxLen);
  }

  /**
   * 清理字符串，移除HTML标签、空格、标点符号等
   * @param {string} str - 原始字符串
   * @returns {string} - 清理后的字符串
   */
  function normalizeString(str) {
    if (!str || typeof str !== "string") return "";
    return str
      .toLowerCase()                          // 转小写
      .replace(/<[^>]*>/g, "")                // 移除HTML标签
      .replace(/&nbsp;/gi, " ")              // 替换HTML空格
      .replace(/&[a-z]+;/gi, "")             // 移除其他HTML实体
      .replace(/[\s\u3000]+/g, "")           // 移除所有空格（包括中文空格）
      .replace(/[\.,;:，。；：“”‘’]/g, "") // 移除标点符号
      .trim();
  }

  /**
   * 使用多种策略匹配答案和选项
   * @param {string} answer - 答案字符串
   * @param {string} option - 选项字符串
   * @param {number} threshold - 相似度阈值（0-1），默认0.8
   * @returns {object} - { match: boolean, similarity: number, method: string }
   */
  function fuzzyMatch(answer, option, threshold = 0.8) {
    // 策略1：精确匹配（最高优先级）
    if (answer === option) {
      return { match: true, similarity: 1.0, method: "exact" };
    }

    // 清理字符串
    const normalizedAnswer = normalizeString(answer);
    const normalizedOption = normalizeString(option);

    // 策略2：清理后精确匹配
    if (normalizedAnswer === normalizedOption) {
      return { match: true, similarity: 1.0, method: "normalized_exact" };
    }

    // 策略3：包含关系匹配（答案包含选项或选项包含答案）
    if (normalizedAnswer.includes(normalizedOption) || normalizedOption.includes(normalizedAnswer)) {
      const ratio = Math.min(normalizedAnswer.length, normalizedOption.length) /
                    Math.max(normalizedAnswer.length, normalizedOption.length);
      if (ratio >= 0.7) { // 长度比例 >= 70%
        return { match: true, similarity: 0.95, method: "contains" };
      }
    }

    // 策略4：模糊匹配（基于编辑距离）
    if (normalizedAnswer.length > 0 && normalizedOption.length > 0) {
      const similarity = stringSimilarity(normalizedAnswer, normalizedOption);
      if (similarity >= threshold) {
        return { match: true, similarity: similarity, method: "fuzzy" };
      }
    }

    // 未匹配
    return { match: false, similarity: 0, method: "none" };
  }
  // ============ 优化4结束 ============

  // ============ 优化5+6+8：LLM提示词优化+配置验证+错误处理 ============

  /**
   * 学科领域检测（基于关键词）
   */
  function detectSubject(question) {
    const subjects = {
      '计算机': ['编程', '算法', '数据结构', '数据库', '网络', '操作系统', 'Java', 'Python', 'C++', 'SQL'],
      '数学': ['函数', '导数', '积分', '矩阵', '方程', '概率', '统计', '线性', '代数'],
      '英语': ['translate', 'grammar', 'vocabulary', 'reading', 'the', 'is', 'are', 'was', 'were'],
      '物理': ['力', '加速度', '能量', '动能', '势能', '电路', '磁场', '电场', '波'],
      '化学': ['化学式', '反应', '元素', '化合物', '氧化', '还原', '电子', '原子'],
      '生物': ['细胞', 'DNA', 'RNA', '基因', '蛋白质', '遗传', '进化', '生态'],
      '历史': ['朝代', '皇帝', '战争', '革命', '改革', '古代', '近代', '现代'],
      '政治': ['马克思', '毛泽东', '郓小平', '党', '政策', '主义', '思想', '理论'],
      '经济': ['经济', '市场', '供给', '需求', '价格', '货币', 'GDP', '通货膨胀'],
      '文学': ['诗', '词', '小说', '散文', '作者', '作品', '文学', '艺术']
    };

    const questionLower = question.toLowerCase();
    let bestMatch = { subject: '通用', score: 0 };

    for (const [subject, keywords] of Object.entries(subjects)) {
      let score = 0;
      for (const keyword of keywords) {
        if (questionLower.includes(keyword.toLowerCase())) {
          score++;
        }
      }
      if (score > bestMatch.score) {
        bestMatch = { subject, score };
      }
    }

    return bestMatch.score >= 2 ? bestMatch.subject : '通用';
  }

  /**
   * 根据学科和题型生成优化的提示词
   */
  function generateLLMPrompt(questionData) {
    const questionTypeMap = {
      "0": "单选题", "1": "多选题", "2": "填空题",
      "3": "判断题", "4": "简答题", "5": "名词解释",
      "6": "论述题", "7": "计算题"
    };
    const typeText = questionTypeMap[questionData.type] || "未知题型";
    const subject = detectSubject(questionData.question);

    let prompt = `你是一个专业的${subject}学科教育考试答题助手。请严格按照要求回答问题。\n\n`;
    prompt += `【题型】${typeText}\n`;
    prompt += `【学科】${subject}\n`;
    prompt += `【题目】${questionData.question}\n\n`;

    if (questionData.options && questionData.options.length > 0) {
      prompt += `【选项】\n`;
      questionData.options.forEach((opt, idx) => {
        prompt += `${String.fromCharCode(65 + idx)}. ${opt}\n`;
      });
      prompt += `\n`;
    }

    // 根据题型和学科给出精确的回答要求
    prompt += `【回答要求】\n`;

    if (questionData.type === "0") {
      prompt += `- 这是单选题，只有一个正确答案\n`;
      prompt += `- 请直接返回正确选项的完整内容\n`;
      prompt += `- 不要包含选项字母(A/B/C/D)\n`;
      prompt += `- 不要添加任何解释说明\n`;
      prompt += `- 答案必须与选项内容完全一致\n\n`;
      prompt += `示例：\n题目：中国的首都是哪里？\nA. 上海\nB. 广州\nC. 北京\nD. 深圳\n答案：北京`;
    } else if (questionData.type === "1") {
      prompt += `- 这是多选题，可能有多个正确答案\n`;
      prompt += `- 请返回所有正确选项的完整内容\n`;
      prompt += `- 多个答案用#分隔\n`;
      prompt += `- 不要包含选项字母(A/B/C/D)\n`;
      prompt += `- 不要添加任何解释说明\n`;
      prompt += `- 答案必须与选项内容完全一致\n\n`;
      prompt += `示例：\n题目：以下哪些是中国的直辖市？\nA. 北京\nB. 上海\nC. 广州\nD. 重庆\n答案：北京#上海#重庆`;
    } else if (questionData.type === "3") {
      prompt += `- 这是判断题\n`;
      prompt += `- 只能返回"正确"或"错误"两个字\n`;
      prompt += `- 不要添加任何其他内容\n\n`;
      prompt += `示例：\n题目：太阳从西边升起。\n答案：错误`;
    } else if (questionData.type === "2") {
      prompt += `- 这是填空题\n`;
      prompt += `- 如果有多个空，用#分隔每个答案\n`;
      prompt += `- 直接给出答案，不要添加"第一空："等前缀\n\n`;
      prompt += `示例：\n题目：中国的首都是______，最大的城市是______。\n答案：北京#上海`;
    } else if (["4", "5", "6", "7"].includes(questionData.type)) {
      prompt += `- 请直接给出答案内容\n`;
      prompt += `- 答案要简洁准确\n`;
      if (subject === '计算机' || subject === '数学') {
        prompt += `- 如果涉及公式或代码，请给出关键步骤\n`;
      }
      prompt += `- 不要添加过多解释\n\n`;
      if (subject === '计算机') {
        prompt += `示例：\n题目：简述数组和链表的区别。\n答案：数组是连续存储，支持随机访问；链表是离散存储，支持动态插入删除。`;
      } else {
        prompt += `示例：\n题目：简述人工智能的定义。\n答案：人工智能是计算机科学的一个分支，它企图了解智能的实质，并生产出一种新的能以人类智能相似的方式做出反应的智能机器。`;
      }
    }

    return { prompt, subject, typeText };
  }

  /**
   * 验证LLM API配置
   */
  function validateLLMConfig(config) {
    const errors = [];

    if (!config.llmApiUrl) {
      errors.push('缺少大模型API地址');
    } else {
      // 验证URL格式
      try {
        new URL(config.llmApiUrl);
        if (!/^https?:\/\//i.test(config.llmApiUrl)) {
          errors.push('API地址必须以http://或https://开头');
        }
      } catch (e) {
        errors.push('API地址格式不正确');
      }
    }

    if (!config.llmApiKey) {
      errors.push('缺少API密钥');
    } else if (config.llmApiKey.length < 10) {
      errors.push('API密钥长度过短，可能不正确');
    }

    if (!config.llmModel) {
      errors.push('缺少模型名称');
    }

    return {
      valid: errors.length === 0,
      errors: errors
    };
  }

  /**
   * 统一的错误处理函数
   */
  function handleError(error, context = '', notify = true) {
    const errorInfo = {
      time: new Date().toLocaleTimeString(),
      context: context,
      message: error.message || String(error),
      type: error.name || 'Error'
    };

    // 记录到控制台
    console.error(`❌ ${context}:`, error);

    // 根据错误类型给出友好的提示
    let userMessage = '';
    if (error.message && error.message.includes('timeout')) {
      userMessage = '请求超时，请检查网络连接';
    } else if (error.message && error.message.includes('Network')) {
      userMessage = '网络错误，请稍后重试';
    } else if (error.message && error.message.includes('401')) {
      userMessage = 'API密钥错误，请检查配置';
    } else if (error.message && error.message.includes('403')) {
      userMessage = '没有权限，请检查API密钥';
    } else if (error.message && error.message.includes('429')) {
      userMessage = '请求过于频繁，请稍后重试';
    } else if (error.message && error.message.includes('500')) {
      userMessage = '服务器错误，请稍后重试';
    } else {
      userMessage = `${context}失败: ${error.message || '未知错误'}`;
    }

    // 显示通知
    if (notify && typeof ElementPlus !== 'undefined') {
      ElementPlus.ElNotification({
        title: '错误提示',
        message: userMessage,
        type: 'error',
        duration: 5000
      });
    }

    return errorInfo;
  }

  // ============ 优化5+6+8结束 ============
  const _sfc_main$1 = vue.defineComponent({ components: {}, setup() {
    const formstoreObj = useformStore(), { forminput, dialogV, activeName } = pinia$1.storeToRefs(formstoreObj), ruleFormRef = vue.ref(), rules = vue.reactive({ interval: [{ required: true, message: "间隔时间不能为空" }, { type: "number", message: "间隔时间必须为数字" }, { validator: (rule, value) => value >= 0 ? Promise.resolve() : Promise.reject("间隔时间必须大于等于0") }], answerInterval: [{ required: true, message: "答题间隔不能为空" }, { type: "number", message: "答题间隔必须为数字" }, { validator: (rule, value) => value >= 0 ? Promise.resolve() : Promise.reject("答题间隔必须大于等于0") }], token: [{ validator: (rule, value) => {
      if (value) {
        return /^[a-zA-Z0-9]{6,}$/.test(value) ? Promise.resolve() : Promise.reject("token格式错误");
      }
      return Promise.resolve();
    } }] });
    return { dialogV, activeName, ruleFormRef, forminput, rules, submitForm: async (formEl) => {
      formEl && await formEl.validate((valid, fields) => {
        valid && (formstoreObj.saveConfig(forminput.value), ElementPlus.ElNotification({ title: "Success", message: "配置保存成功,请自行刷新页面", type: "success" }), dialogV.value = false);
      });
    }, userConfig, Setting: setting_default };
  } }), _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props)
      target[key] = val;
    return target;
  }, _hoisted_1$1 = { class: "dialog-footer" };
  const App = _export_sfc(_sfc_main$1, [["render", function(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_el_button = vue.resolveComponent("el-button"), _component_el_switch = vue.resolveComponent("el-switch"), _component_el_input = vue.resolveComponent("el-input"), _component_el_input_number = vue.resolveComponent("el-input-number"), _component_el_option = vue.resolveComponent("el-option"), _component_el_select = vue.resolveComponent("el-select"), _component_el_checkbox = vue.resolveComponent("el-checkbox"), _component_el_checkbox_group = vue.resolveComponent("el-checkbox-group"), _component_el_tooltip = vue.resolveComponent("el-tooltip"), _component_el_form_item = vue.resolveComponent("el-form-item"), _component_el_tab_pane = vue.resolveComponent("el-tab-pane"), _component_el_tabs = vue.resolveComponent("el-tabs"), _component_el_form = vue.resolveComponent("el-form"), _component_el_dialog = vue.resolveComponent("el-dialog");
    return vue.openBlock(), vue.createElementBlock(vue.Fragment, null, [vue.createVNode(_component_el_button, { type: "primary", id: "askbutton", icon: _ctx.Setting, circle: "", onClick: _cache[0] || (_cache[0] = ($event) => openLocalSettings()) }, null, 8, ["icon"]), vue.createVNode(_component_el_dialog, { modelValue: _ctx.dialogV, "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => _ctx.dialogV = $event), title: "📚超星学习通AI助手", width: "580px", modal: true, center: "", draggable: "", borderRadius: "12px", boxShadow: "0 8px 32px rgba(0,0,0,0.2)" }, { footer: vue.withCtx(() => [vue.createElementVNode("span", _hoisted_1$1, [vue.createVNode(_component_el_button, { onClick: _cache[2] || (_cache[2] = ($event) => _ctx.dialogV = false) }, { default: vue.withCtx(() => [vue.createTextVNode("取消")]), _: 1 }), vue.createVNode(_component_el_button, { type: "primary", onClick: _cache[3] || (_cache[3] = ($event) => _ctx.submitForm(_ctx.ruleFormRef)) }, { default: vue.withCtx(() => [vue.createTextVNode("保存")]), _: 1 })])]), default: vue.withCtx(() => [vue.createVNode(_component_el_form, { ref: "ruleFormRef", rules: _ctx.rules, model: _ctx.forminput, class: "demo-ruleForm", style: { "min-height": "360px" } }, { default: vue.withCtx(() => [vue.createVNode(_component_el_tabs, { class: "demo-tabs", modelValue: _ctx.activeName, "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => _ctx.activeName = $event) }, { default: vue.withCtx(() => [(vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.userConfig, (item) => (vue.openBlock(), vue.createBlock(_component_el_tab_pane, { key: item.name, label: item.label, name: item.name }, { default: vue.withCtx(() => [(vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(item.config, (item1) => (vue.openBlock(), vue.createBlock(_component_el_form_item, { label: item1.label, prop: item1.name }, { default: vue.withCtx(() => [vue.createVNode(_component_el_tooltip, { class: "box-item", effect: "dark", content: item1.desc || "", placement: "top" }, { default: vue.withCtx(() => ["switch" === item1.type ? (vue.openBlock(), vue.createBlock(_component_el_switch, { key: 0, modelValue: _ctx.forminput[item1.name], "onUpdate:modelValue": ($event) => _ctx.forminput[item1.name] = $event }, null, 8, ["modelValue", "onUpdate:modelValue"])) : "input" === item1.type ? (vue.openBlock(), vue.createBlock(_component_el_input, { key: 1, modelValue: _ctx.forminput[item1.name], "onUpdate:modelValue": ($event) => _ctx.forminput[item1.name] = $event }, null, 8, ["modelValue", "onUpdate:modelValue"])) : "number" === item1.type ? (vue.openBlock(), vue.createBlock(_component_el_input_number, { key: 2, modelValue: _ctx.forminput[item1.name], "onUpdate:modelValue": ($event) => _ctx.forminput[item1.name] = $event }, null, 8, ["modelValue", "onUpdate:modelValue"])) : "select" === item1.type ? (vue.openBlock(), vue.createBlock(_component_el_select, { key: 3, modelValue: _ctx.forminput[item1.name], "onUpdate:modelValue": ($event) => _ctx.forminput[item1.name] = $event, placeholder: "请选择" }, { default: vue.withCtx(() => [(vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(item1.options, (item2) => (vue.openBlock(), vue.createBlock(_component_el_option, { key: item2.value, label: item2.label, value: item2.value }, null, 8, ["label", "value"]))), 128))]), _: 2 }, 1032, ["modelValue", "onUpdate:modelValue"])) : "checkbox" === item1.type ? (vue.openBlock(), vue.createBlock(_component_el_checkbox_group, { key: 4, modelValue: _ctx.forminput[item1.name], "onUpdate:modelValue": ($event) => _ctx.forminput[item1.name] = $event }, { default: vue.withCtx(() => [(vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(item1.options, (item2) => (vue.openBlock(), vue.createBlock(_component_el_checkbox, { key: item2.value, label: item2.value, name: item2.value }, { default: vue.withCtx(() => [vue.createTextVNode(vue.toDisplayString(item2.label), 1)]), _: 2 }, 1032, ["label", "name"]))), 128))]), _: 2 }, 1032, ["modelValue", "onUpdate:modelValue"])) : vue.createCommentVNode("", true)]), _: 2 }, 1032, ["content"])]), _: 2 }, 1032, ["label", "prop"]))), 256))]), _: 2 }, 1032, ["label", "name"]))), 128))]), _: 1 }, 8, ["modelValue"])]), _: 1 }, 8, ["rules", "model"])]), _: 1 }, 8, ["modelValue"])], 64);
  }], ["__scopeId", "data-v-6ed29f7f"]]);
  let defaultConfig = getConfig();
  class ServerApi {
    constructor(window2 = _unsafeWindow) {
      __publicField(this, "api1", "http://api.tikuhai.com");
      __publicField(this, "api2", "http://cx.icodef.com/wyn-nb?v=4");
      __publicField(this, "api3", "https://tk.enncy.cn/query");
      __publicField(this, "api4", "https://api.muketool.com/cx/v2/query");
      __publicField(this, "windowz", _unsafeWindow);
      this.windowz = window2;
    }
    async defaultRequest(url, method, data = {}, headers = {}, type = false, timeout = 10000) {
      var _a;
      return type && (headers = { "Content-Type": "POST" == method ? "application/json" : "text/plain", Referer: this.windowz.location.href, v: _GM_info.script.version, key: defaultConfig.thtoken || "", uid: _unsafeWindow.uid || ((_a = _unsafeWindow == null ? void 0 : _unsafeWindow.getCookie) == null ? void 0 : _a.call(_unsafeWindow, "_uid")) || "", ...headers }), withRetry(() => new Promise((resolve, reject) => {
        shouldDebug() && console.log("📡 request", { method, url });
        _GM_xmlhttpRequest({ method, url, data: JSON.stringify(data), headers, timeout, onload: (res) => {
          // 检查响应状态码
          if (res.status >= 200 && res.status < 300) {
            resolve(res);
          } else if (res.status >= 400 && res.status < 500) {
            // 客户端错误不重试
            reject(new Error(`Client error: ${res.status} ${res.statusText}`));
          } else {
            // 服务器错误或其他情况可以重试
            reject(new Error(`Request failed: ${res.status} ${res.statusText}`));
          }
        }, ontimeout: () => {
          reject(new Error("Request timeout"));
        }, onerror: (err) => {
          reject(new Error(`Network error: ${err}`));
        } });
      }), { retries: 2, baseDelayMs: 1000 }); // API请求使用较少的重试次数
    }
    async getAnswer(questionData) {
      return defaultConfig = getConfig(), new Promise((resolve) => {
        // 缓存命中优先（使用置信度检查）
        try {
          const cacheKey = getAnswerCacheKey(md5, questionData);
          const cached = getCachedAnswer(cacheKey, 0.7); // 要求置信度 >= 0.7
          if (cached && cached.value) {
            shouldDebug() && console.log("✅ answer cache hit", { key: cacheKey, confidence: cached.confidence });
            resolve({ form: "缓存(题库海)", answer: cached.value });
            return;
          }
        } catch (_) {}
        questionData = { key: defaultConfig.thtoken || "", ...questionData }, this.defaultRequest(`${this.api1}/search`, "POST", questionData, {}, true, 15000) // 增加超时时间到15秒
          .then((res) => {
            const data = JSON.parse(res.responseText);
            // 只有在成功获取答案时才缓存
            if (data.code === 1 && (data.data && data.data.answer || data.msg)) {
              const ans = data.data && data.data.answer || data.msg || "";
              try {
                const cacheKey = getAnswerCacheKey(md5, questionData);
                // 题库海API置信度较高，缓存更长时间
                ans && setCachedAnswer(cacheKey, ans, 7200000, 0.85, "题库海"); // 置信度0.85
              } catch(_){}
              resolve({
                form: "题库海",
                answer: ans,
                num: data.data && data.data.num || "",
                usenum: data.data && data.data.usenum || ""
              });
            } else {
              // 错误情况缓存空结果，低置信度短时间
              try {
                const cacheKey = getAnswerCacheKey(md5, questionData);
                setCachedAnswer(cacheKey, "", 600000, 0.3, "题库海"); // 置信度0.3
              } catch(_){}
              resolve({ form: "题库海", answer: data.msg || "" });
            }
          }).catch((e) => {
            // 网络错误缓存空结果，低置信度
            try {
              const cacheKey = getAnswerCacheKey(md5, questionData);
              setCachedAnswer(cacheKey, "", 300000, 0.2, "题库海"); // 置信度0.2
            } catch(_){}
            resolve({ form: "题库海", answer: "" });
          });
      });
    }
    async getAnswer2(questionData) {
      let ip = Array.from({ length: 4 }, () => Math.floor(255 * Math.random())).join(".");
      return new Promise((resolve) => {
        // 先检查缓存（较高置信度要求）
        try {
          const cacheKey = getAnswerCacheKey(md5, questionData);
          const cached = getCachedAnswer(cacheKey, 0.7);
          if (cached && cached.value) {
            shouldDebug() && console.log("✅ answer2 cache hit", { key: cacheKey, confidence: cached.confidence });
            resolve({ form: "缓存(一之题库)", answer: cached.value });
            return;
          }
        } catch (_) {}

        let ques = { question: questionData.question };
        this.defaultRequest(this.api2, "POST", ques, {
          "Content-Type": "application/json",
          Authorization: defaultConfig.yztoken,
          "X-Forwarded-For": ip,
          "X-Real-IP": ip
        }, false, 12000) // 设置12秒超时
        .then((response) => {
          const res = JSON.parse(response.responseText);
          let answer = "";
          if (1 === res.code) {
            let data = res.data.replace(/javascript:void\(0\);/g, "").trim().replace(/\n/g, "");
            // 增加更多过滤条件
            if (!data.includes("叛逆") &&
                !data.includes("公众号") &&
                !data.includes("李恒雅") &&
                !data.includes("一之") &&
                !data.includes("关注") &&
                !data.includes("微信") &&
                data.length > 0) {
              answer = data.split("#");

              // 缓存成功获取的答案，一之题库置信度中等
              try {
                const cacheKey = getAnswerCacheKey(md5, questionData);
                Array.isArray(answer) ?
                  setCachedAnswer(cacheKey, answer.join('#'), 7200000, 0.75, "一之题库") : // 置信度0.75
                  setCachedAnswer(cacheKey, answer, 7200000, 0.75, "一之题库");
              } catch(_){}
            }
          } else {
            // 错误情况缓存空结果
            try {
              const cacheKey = getAnswerCacheKey(md5, questionData);
              setCachedAnswer(cacheKey, "", 600000, 0.3, "一之题库"); // 置信度0.3
            } catch(_){}
          }
          resolve({ form: "一之题库", answer });
        }).catch(() => {
          // 网络错误缓存空结果
          try {
            const cacheKey = getAnswerCacheKey(md5, questionData);
            setCachedAnswer(cacheKey, "", 300000, 0.2, "一之题库"); // 置信度0.2
          } catch(_){}
          resolve({ form: "一之题库", answer: "" });
        });
      });
    }
    async getAnswer3(questionData) {
      return new Promise((resolve) => {
        // 先检查缓存（中等置信度要求）
        try {
          const cacheKey = getAnswerCacheKey(md5, questionData);
          const cached = getCachedAnswer(cacheKey, 0.65);
          if (cached && cached.value) {
            shouldDebug() && console.log("✅ answer3 cache hit", { key: cacheKey, confidence: cached.confidence });
            resolve({ form: "缓存(言溪题库)", answer: cached.value });
            return;
          }
        } catch (_) {}

        const ques = { token: defaultConfig.enncytoken, title: questionData.question };
        this.defaultRequest(this.api3, "POST", ques, {}, false, 12000) // 设置12秒超时
          .then((response) => {
            const res = JSON.parse(response.responseText);
            let answer = "";
            if (1 === res.code && res.data && res.data.answer) {
              answer = res.data.answer;

              // 缓存成功获取的答案，言溪题库置信度中等
              try {
                const cacheKey = getAnswerCacheKey(md5, questionData);
                setCachedAnswer(cacheKey, answer, 7200000, 0.7, "言溪题库"); // 置信度0.7
              } catch(_){}
            } else {
              // 错误情况缓存空结果
              try {
                const cacheKey = getAnswerCacheKey(md5, questionData);
                setCachedAnswer(cacheKey, "", 600000, 0.3, "言溪题库"); // 置信度0.3
              } catch(_){}
            }
            resolve({ form: "言溪题库", answer });
          }).catch(() => {
            // 网络错误缓存空结果
            try {
              const cacheKey = getAnswerCacheKey(md5, questionData);
              setCachedAnswer(cacheKey, "", 300000, 0.2, "言溪题库"); // 置信度0.2
            } catch(_){}
            resolve({ form: "言溪题库", answer: "" });
          });
      });
    }

    async getAnswer4(questionData) {
      return new Promise((resolve) => {
        // 先检查缓存（中等置信度要求）
        try {
          const cacheKey = getAnswerCacheKey(md5, questionData);
          const cached = getCachedAnswer(cacheKey, 0.65);
          if (cached && cached.value) {
            shouldDebug() && console.log("✅ answer4 cache hit", { key: cacheKey, confidence: cached.confidence });
            resolve({ form: "缓存(free4)", answer: cached.value });
            return;
          }
        } catch (_) {}

        const ques = { question: questionData.question, type: parseInt(questionData.type) };
        this.defaultRequest(this.api4, "POST", ques, { "Content-Type": "application/json" }, false, 12000) // 设置12秒超时
          .then((response) => {
            const res = JSON.parse(response.responseText);
            let answer = "";
            if (1 === res.code && res.data) {
              answer = res.data.split("#");

              // 缓存成功获取的答案，free4置信度中等
              try {
                const cacheKey = getAnswerCacheKey(md5, questionData);
                Array.isArray(answer) ?
                  setCachedAnswer(cacheKey, answer.join('#'), 7200000, 0.7, "free4") : // 置信度0.7
                  setCachedAnswer(cacheKey, answer, 7200000, 0.7, "free4");
              } catch(_){}
            } else {
              // 错误情况缓存空结果
              try {
                const cacheKey = getAnswerCacheKey(md5, questionData);
                setCachedAnswer(cacheKey, "", 600000, 0.3, "free4"); // 置信度0.3
              } catch(_){}
            }
            resolve({ form: "free4", answer });
          }).catch(() => {
            // 网络错误缓存空结果
            try {
              const cacheKey = getAnswerCacheKey(md5, questionData);
              setCachedAnswer(cacheKey, "", 300000, 0.2, "free4"); // 置信度0.2
            } catch(_){}
            resolve({ form: "free4", answer: "" });
          });
      });
    }
    async getLLMAnswer(questionData) {
      const config = getConfig();
      if (!config.useLLM || !config.llmApiUrl || !config.llmApiKey) {
        return { form: "大模型", answer: "" };
      }

      // 优化5+6：验证配置
      const validation = validateLLMConfig(config);
      if (!validation.valid) {
        const errorMsg = '大模型配置错误: ' + validation.errors.join(', ');
        handleError(new Error(errorMsg), '大模型API配置', true);
        return { form: "大模型", answer: "" };
      }

      // 优化的重试配置
      const retryConfig = {
        retries: 2,
        baseDelayMs: 2000,
        maxDelayMs: 15000,
        exponentialBase: 3
      };

      return withRetry(async () => {
        // 优化5：使用优化的提示词生成
        const { prompt, subject, typeText } = generateLLMPrompt(questionData);

        shouldDebug() && console.log("🤖 大模型提示词", { subject, typeText, promptLength: prompt.length });

        const requestData = {
          model: config.llmModel,
          messages: [{ role: "user", content: prompt }],
          temperature: 0.1,  // 降低温度，让答案更确定
          max_tokens: 800,   // 增加最大token数以支持更长答案
          top_p: 0.9,        // nucleus sampling参数
          frequency_penalty: 0.0,
          presence_penalty: 0.0
        };

        if (!/^https:\/\//i.test(config.llmApiUrl)) {
          console.warn("建议使用 HTTPS 的 LLM API 地址:", config.llmApiUrl);
        }
        shouldDebug() && console.log("发送请求到:", config.llmApiUrl);
        shouldDebug() && console.log("使用模型:", config.llmModel, "APIKEY:", maskKey(String(config.llmApiKey || "")));

        return new Promise((resolve, reject) => {
          _GM_xmlhttpRequest({
            method: "POST",
            url: config.llmApiUrl,
            data: JSON.stringify(requestData),
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${config.llmApiKey}`
            },
            timeout: 45000, // 增加大模型API超时时间到45秒
            onload: (res) => {
              try {
                shouldDebug() && console.log("收到响应:", res.status, res.statusText);

                // 检查HTTP状态码
                if (res.status < 200 || res.status >= 300) {
                  throw new Error(`HTTP ${res.status}: ${res.statusText}`);
                }

                const data = JSON.parse(res.responseText);
                shouldDebug() && console.log("响应数据(隐藏正文):", { choices: Array.isArray(data && data.choices) ? data.choices.length : 0 });

                let answer = "";
                if (data.choices && data.choices[0] && data.choices[0].message) {
                  answer = data.choices[0].message.content.trim();
                  shouldDebug() && console.log("大模型原始答案:", answer);

                  // 清理答案格式
                  answer = answer.replace(/^答案[：:]\s*/g, '').trim();
                  answer = answer.replace(/^[【答案】]\s*/g, '').trim();
                  answer = answer.replace(/\n/g, '');

                  // 对于选择题，尝试匹配选项内容
                  if ((questionData.type === "0" || questionData.type === "1") && questionData.options) {
                    const letterMatch = answer.match(/[A-Z]/g);
                    if (letterMatch) {
                      const matchedOptions = [];
                      letterMatch.forEach(letter => {
                        const index = letter.charCodeAt(0) - 65;
                        if (index >= 0 && index < questionData.options.length) {
                          matchedOptions.push(questionData.options[index]);
                        }
                      });
                      if (matchedOptions.length > 0) {
                        answer = matchedOptions.join('#');
                        shouldDebug() && console.log("从字母转换为选项内容:", answer);
                      }
                    }
                  }

                  // 处理多选题和填空题的分隔符
                  if (questionData.type === "1" || questionData.type === "2") {
                    answer = answer.split('#').map(a => a.trim()).filter(a => a);
                    shouldDebug() && console.log("处理后的答案数组:", answer);
                  }

                  shouldDebug() && console.log("最终答案:", answer);
                } else {
                  console.error("响应格式错误，未找到答案");
                  throw new Error("Invalid response format");
                }
                resolve({ form: "大模型", answer });
              } catch (e) {
                // 优化8：统一错误处理
                handleError(e, '大模型响应解析', false);
                reject(e);
              }
            },
            ontimeout: () => {
              // 优化8：统一错误处理
              const error = new Error("Request timeout");
              handleError(error, '大模型API请求超时', false);
              reject(error);
            },
            onerror: (err) => {
              // 优化8：统一错误处理
              const error = new Error(`Network error: ${err}`);
              handleError(error, '大模型API网络错误', false);
              reject(error);
            }
          });
        });
      }, retryConfig);
    }

    async s(questionList, url) {
      return new Promise(async (resolve) => {
        const ques = { questionList, url };
        await this.defaultRequest(`${this.api1}/save1`, "POST", ques, { "Content-Type": "application/json" }).then((response) => {
          resolve();
        }).catch((e) => {
          resolve();
        });
      });
    }
    async s2(data) {
      data.url && this.defaultRequest(data.url, "GET", null, {}).then(async (response) => {
        const html = response.responseText;
        let document1, questionList, questionListHtml;
        document1 = new DOMParser().parseFromString(html, "text/html"), questionList = document1.getElementsByClassName("Py-mian1"), questionListHtml = [];
        for (let i = 0; i < questionList.length; i++)
          try {
            if (0 === i)
              continue;
            let questionTitle = removeHtml(questionList[i].getElementsByClassName("Py-m1-title")[0].innerHTML), questionType$1 = questionTitle.match(/\[(.*?)\]/)[1];
            if ("单选题" === questionType$1 || "多选题" === questionType$1) {
              questionTitle = questionTitle.replace(/[0-9]{1,3}.\s/gi, "").replace(/(^\s*)|(\s*$)/g, "").replace(/^【.*?】\s*/, "").replace(/\[(.*?)\]\s*/, "").replace(/\s*（\d+\.\d+分）$/, "");
              let optionHtml = $(questionList[i]).find("ul.answerList li.clearfix"), optionText = [];
              optionHtml.each(function(index, item) {
                let abcd = String.fromCharCode(65 + index) + ".", optionTemp = removeHtml(item.innerHTML);
                0 == optionTemp.indexOf(abcd) && (optionTemp = optionTemp.replace(abcd, "").trim()), optionText.push(optionTemp);
              }), questionListHtml.push({ question: questionTitle, type: questionType[questionType$1], options: optionText, questionData: questionList[i].innerHTML });
            }
          } catch (e) {
            continue;
          }
        let postData = { questionList: questionListHtml, url: data.url };
        await this.defaultRequest(data.url1, "POST", postData, {}, true).then().catch();
      }).catch();
    }
  }
  function getDefaultExportFromCjs(x) {
    return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x.default : x;
  }
  var Typr = { parse: function(buff) {
    var bin = Typr._bin, data = new Uint8Array(buff), offset = 0;
    bin.readFixed(data, offset), offset += 4;
    var numTables = bin.readUshort(data, offset);
    offset += 2, bin.readUshort(data, offset), offset += 2, bin.readUshort(data, offset), offset += 2, bin.readUshort(data, offset), offset += 2;
    for (var tags = ["cmap", "head", "hhea", "maxp", "hmtx", "name", "OS/2", "post", "loca", "glyf", "kern", "CFF ", "GPOS", "GSUB", "SVG "], obj = { _data: data }, tabs = {}, i = 0; i < numTables; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4, bin.readUint(data, offset), offset += 4;
      var toffset = bin.readUint(data, offset);
      offset += 4;
      var length = bin.readUint(data, offset);
      offset += 4, tabs[tag] = { offset: toffset, length };
    }
    for (i = 0; i < tags.length; i++) {
      var t = tags[i];
      tabs[t] && (obj[t.trim()] = Typr[t.trim()].parse(data, tabs[t].offset, tabs[t].length, obj));
    }
    return obj;
  }, _tabOffset: function(data, tab) {
    for (var bin = Typr._bin, numTables = bin.readUshort(data, 4), offset = 12, i = 0; i < numTables; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4, bin.readUint(data, offset), offset += 4;
      var toffset = bin.readUint(data, offset);
      if (offset += 4, bin.readUint(data, offset), offset += 4, tag == tab)
        return toffset;
    }
    return 0;
  } };
  Typr._bin = { readFixed: function(data, o) {
    return (data[o] << 8 | data[o + 1]) + (data[o + 2] << 8 | data[o + 3]) / 65540;
  }, readF2dot14: function(data, o) {
    return Typr._bin.readShort(data, o) / 16384;
  }, readInt: function(buff, p) {
    var a = Typr._bin.t.uint8;
    return a[0] = buff[p + 3], a[1] = buff[p + 2], a[2] = buff[p + 1], a[3] = buff[p], Typr._bin.t.int32[0];
  }, readInt8: function(buff, p) {
    return Typr._bin.t.uint8[0] = buff[p], Typr._bin.t.int8[0];
  }, readShort: function(buff, p) {
    var a = Typr._bin.t.uint8;
    return a[1] = buff[p], a[0] = buff[p + 1], Typr._bin.t.int16[0];
  }, readUshort: function(buff, p) {
    return buff[p] << 8 | buff[p + 1];
  }, readUshorts: function(buff, p, len) {
    for (var arr = [], i = 0; i < len; i++)
      arr.push(Typr._bin.readUshort(buff, p + 2 * i));
    return arr;
  }, readUint: function(buff, p) {
    var a = Typr._bin.t.uint8;
    return a[3] = buff[p], a[2] = buff[p + 1], a[1] = buff[p + 2], a[0] = buff[p + 3], Typr._bin.t.uint32[0];
  }, readUint64: function(buff, p) {
    return 4294967296 * Typr._bin.readUint(buff, p) + Typr._bin.readUint(buff, p + 4);
  }, readASCII: function(buff, p, l) {
    for (var s = "", i = 0; i < l; i++)
      s += String.fromCharCode(buff[p + i]);
    return s;
  }, readUnicode: function(buff, p, l) {
    for (var s = "", i = 0; i < l; i++) {
      var c = buff[p++] << 8 | buff[p++];
      s += String.fromCharCode(c);
    }
    return s;
  }, _tdec: window.TextDecoder ? new window.TextDecoder() : null, readUTF8: function(buff, p, l) {
    var tdec = Typr._bin._tdec;
    return tdec && 0 == p && l == buff.length ? tdec.decode(buff) : Typr._bin.readASCII(buff, p, l);
  }, readBytes: function(buff, p, l) {
    for (var arr = [], i = 0; i < l; i++)
      arr.push(buff[p + i]);
    return arr;
  }, readASCIIArray: function(buff, p, l) {
    for (var s = [], i = 0; i < l; i++)
      s.push(String.fromCharCode(buff[p + i]));
    return s;
  } }, Typr._bin.t = { buff: new ArrayBuffer(8) }, Typr._bin.t.int8 = new Int8Array(Typr._bin.t.buff), Typr._bin.t.uint8 = new Uint8Array(Typr._bin.t.buff), Typr._bin.t.int16 = new Int16Array(Typr._bin.t.buff), Typr._bin.t.uint16 = new Uint16Array(Typr._bin.t.buff), Typr._bin.t.int32 = new Int32Array(Typr._bin.t.buff), Typr._bin.t.uint32 = new Uint32Array(Typr._bin.t.buff), Typr._lctf = {}, Typr._lctf.parse = function(data, offset, length, font, subt) {
    var bin = Typr._bin, obj = {}, offset0 = offset;
    bin.readFixed(data, offset), offset += 4;
    var offScriptList = bin.readUshort(data, offset);
    offset += 2;
    var offFeatureList = bin.readUshort(data, offset);
    offset += 2;
    var offLookupList = bin.readUshort(data, offset);
    return offset += 2, obj.scriptList = Typr._lctf.readScriptList(data, offset0 + offScriptList), obj.featureList = Typr._lctf.readFeatureList(data, offset0 + offFeatureList), obj.lookupList = Typr._lctf.readLookupList(data, offset0 + offLookupList, subt), obj;
  }, Typr._lctf.readLookupList = function(data, offset, subt) {
    var bin = Typr._bin, offset0 = offset, obj = [], count = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < count; i++) {
      var noff = bin.readUshort(data, offset);
      offset += 2;
      var lut = Typr._lctf.readLookupTable(data, offset0 + noff, subt);
      obj.push(lut);
    }
    return obj;
  }, Typr._lctf.readLookupTable = function(data, offset, subt) {
    var bin = Typr._bin, offset0 = offset, obj = { tabs: [] };
    obj.ltype = bin.readUshort(data, offset), offset += 2, obj.flag = bin.readUshort(data, offset), offset += 2;
    var cnt = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < cnt; i++) {
      var noff = bin.readUshort(data, offset);
      offset += 2;
      var tab = subt(data, obj.ltype, offset0 + noff);
      obj.tabs.push(tab);
    }
    return obj;
  }, Typr._lctf.numOfOnes = function(n) {
    for (var num = 0, i = 0; i < 32; i++)
      0 != (n >>> i & 1) && num++;
    return num;
  }, Typr._lctf.readClassDef = function(data, offset) {
    var bin = Typr._bin, obj = [], format = bin.readUshort(data, offset);
    if (offset += 2, 1 == format) {
      var startGlyph = bin.readUshort(data, offset);
      offset += 2;
      var glyphCount = bin.readUshort(data, offset);
      offset += 2;
      for (var i = 0; i < glyphCount; i++)
        obj.push(startGlyph + i), obj.push(startGlyph + i), obj.push(bin.readUshort(data, offset)), offset += 2;
    }
    if (2 == format) {
      var count = bin.readUshort(data, offset);
      offset += 2;
      for (i = 0; i < count; i++)
        obj.push(bin.readUshort(data, offset)), offset += 2, obj.push(bin.readUshort(data, offset)), offset += 2, obj.push(bin.readUshort(data, offset)), offset += 2;
    }
    return obj;
  }, Typr._lctf.getInterval = function(tab, val) {
    for (var i = 0; i < tab.length; i += 3) {
      var start = tab[i], end = tab[i + 1];
      if (tab[i + 2], start <= val && val <= end)
        return i;
    }
    return -1;
  }, Typr._lctf.readValueRecord = function(data, offset, valFmt) {
    var bin = Typr._bin, arr = [];
    return arr.push(1 & valFmt ? bin.readShort(data, offset) : 0), offset += 1 & valFmt ? 2 : 0, arr.push(2 & valFmt ? bin.readShort(data, offset) : 0), offset += 2 & valFmt ? 2 : 0, arr.push(4 & valFmt ? bin.readShort(data, offset) : 0), offset += 4 & valFmt ? 2 : 0, arr.push(8 & valFmt ? bin.readShort(data, offset) : 0), offset += 8 & valFmt ? 2 : 0, arr;
  }, Typr._lctf.readCoverage = function(data, offset) {
    var bin = Typr._bin, cvg = {};
    cvg.fmt = bin.readUshort(data, offset), offset += 2;
    var count = bin.readUshort(data, offset);
    return offset += 2, 1 == cvg.fmt && (cvg.tab = bin.readUshorts(data, offset, count)), 2 == cvg.fmt && (cvg.tab = bin.readUshorts(data, offset, 3 * count)), cvg;
  }, Typr._lctf.coverageIndex = function(cvg, val) {
    var tab = cvg.tab;
    if (1 == cvg.fmt)
      return tab.indexOf(val);
    if (2 == cvg.fmt) {
      var ind = Typr._lctf.getInterval(tab, val);
      if (-1 != ind)
        return tab[ind + 2] + (val - tab[ind]);
    }
    return -1;
  }, Typr._lctf.readFeatureList = function(data, offset) {
    var bin = Typr._bin, offset0 = offset, obj = [], count = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < count; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      var noff = bin.readUshort(data, offset);
      offset += 2, obj.push({ tag: tag.trim(), tab: Typr._lctf.readFeatureTable(data, offset0 + noff) });
    }
    return obj;
  }, Typr._lctf.readFeatureTable = function(data, offset) {
    var bin = Typr._bin;
    bin.readUshort(data, offset), offset += 2;
    var lookupCount = bin.readUshort(data, offset);
    offset += 2;
    for (var indices = [], i = 0; i < lookupCount; i++)
      indices.push(bin.readUshort(data, offset + 2 * i));
    return indices;
  }, Typr._lctf.readScriptList = function(data, offset) {
    var bin = Typr._bin, offset0 = offset, obj = {}, count = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < count; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      var noff = bin.readUshort(data, offset);
      offset += 2, obj[tag.trim()] = Typr._lctf.readScriptTable(data, offset0 + noff);
    }
    return obj;
  }, Typr._lctf.readScriptTable = function(data, offset) {
    var bin = Typr._bin, offset0 = offset, obj = {}, defLangSysOff = bin.readUshort(data, offset);
    offset += 2, obj.default = Typr._lctf.readLangSysTable(data, offset0 + defLangSysOff);
    var langSysCount = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < langSysCount; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      var langSysOff = bin.readUshort(data, offset);
      offset += 2, obj[tag.trim()] = Typr._lctf.readLangSysTable(data, offset0 + langSysOff);
    }
    return obj;
  }, Typr._lctf.readLangSysTable = function(data, offset) {
    var bin = Typr._bin, obj = {};
    bin.readUshort(data, offset), offset += 2, obj.reqFeature = bin.readUshort(data, offset), offset += 2;
    var featureCount = bin.readUshort(data, offset);
    return offset += 2, obj.features = bin.readUshorts(data, offset, featureCount), obj;
  }, Typr.CFF = {}, Typr.CFF.parse = function(data, offset, length) {
    var bin = Typr._bin;
    (data = new Uint8Array(data.buffer, offset, length))[offset = 0], data[++offset], data[++offset], data[++offset], offset++;
    var ninds = [];
    offset = Typr.CFF.readIndex(data, offset, ninds);
    for (var names = [], i = 0; i < ninds.length - 1; i++)
      names.push(bin.readASCII(data, offset + ninds[i], ninds[i + 1] - ninds[i]));
    offset += ninds[ninds.length - 1];
    var tdinds = [];
    offset = Typr.CFF.readIndex(data, offset, tdinds);
    var topDicts = [];
    for (i = 0; i < tdinds.length - 1; i++)
      topDicts.push(Typr.CFF.readDict(data, offset + tdinds[i], offset + tdinds[i + 1]));
    offset += tdinds[tdinds.length - 1];
    var topdict = topDicts[0], sinds = [];
    offset = Typr.CFF.readIndex(data, offset, sinds);
    var strings = [];
    for (i = 0; i < sinds.length - 1; i++)
      strings.push(bin.readASCII(data, offset + sinds[i], sinds[i + 1] - sinds[i]));
    if (offset += sinds[sinds.length - 1], Typr.CFF.readSubrs(data, offset, topdict), topdict.CharStrings) {
      offset = topdict.CharStrings;
      sinds = [];
      offset = Typr.CFF.readIndex(data, offset, sinds);
      var cstr = [];
      for (i = 0; i < sinds.length - 1; i++)
        cstr.push(bin.readBytes(data, offset + sinds[i], sinds[i + 1] - sinds[i]));
      topdict.CharStrings = cstr;
    }
    topdict.Encoding && (topdict.Encoding = Typr.CFF.readEncoding(data, topdict.Encoding, topdict.CharStrings.length)), topdict.charset && (topdict.charset = Typr.CFF.readCharset(data, topdict.charset, topdict.CharStrings.length)), topdict.Private && (offset = topdict.Private[1], topdict.Private = Typr.CFF.readDict(data, offset, offset + topdict.Private[0]), topdict.Private.Subrs && Typr.CFF.readSubrs(data, offset + topdict.Private.Subrs, topdict.Private));
    var obj = {};
    for (var p in topdict)
      -1 != ["FamilyName", "FullName", "Notice", "version", "Copyright"].indexOf(p) ? obj[p] = strings[topdict[p] - 426 + 35] : obj[p] = topdict[p];
    return obj;
  }, Typr.CFF.readSubrs = function(data, offset, obj) {
    var bin = Typr._bin, gsubinds = [];
    offset = Typr.CFF.readIndex(data, offset, gsubinds);
    var bias, nSubrs = gsubinds.length;
    bias = nSubrs < 1240 ? 107 : nSubrs < 33900 ? 1131 : 32768, obj.Bias = bias, obj.Subrs = [];
    for (var i = 0; i < gsubinds.length - 1; i++)
      obj.Subrs.push(bin.readBytes(data, offset + gsubinds[i], gsubinds[i + 1] - gsubinds[i]));
  }, Typr.CFF.tableSE = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 0, 111, 112, 113, 114, 0, 115, 116, 117, 118, 119, 120, 121, 122, 0, 123, 0, 124, 125, 126, 127, 128, 129, 130, 131, 0, 132, 133, 0, 134, 135, 136, 137, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 138, 0, 139, 0, 0, 0, 0, 140, 141, 142, 143, 0, 0, 0, 0, 0, 144, 0, 0, 0, 145, 0, 0, 146, 147, 148, 149, 0, 0, 0, 0], Typr.CFF.glyphByUnicode = function(cff, code) {
    for (var i = 0; i < cff.charset.length; i++)
      if (cff.charset[i] == code)
        return i;
    return -1;
  }, Typr.CFF.glyphBySE = function(cff, charcode) {
    return charcode < 0 || charcode > 255 ? -1 : Typr.CFF.glyphByUnicode(cff, Typr.CFF.tableSE[charcode]);
  }, Typr.CFF.readEncoding = function(data, offset, num) {
    Typr._bin;
    var array = [".notdef"], format = data[offset];
    if (offset++, 0 != format)
      throw "error: unknown encoding format: " + format;
    var nCodes = data[offset];
    offset++;
    for (var i = 0; i < nCodes; i++)
      array.push(data[offset + i]);
    return array;
  }, Typr.CFF.readCharset = function(data, offset, num) {
    var bin = Typr._bin, charset = [".notdef"], format = data[offset];
    if (offset++, 0 == format)
      for (var i = 0; i < num; i++) {
        var first = bin.readUshort(data, offset);
        offset += 2, charset.push(first);
      }
    else {
      if (1 != format && 2 != format)
        throw "error: format: " + format;
      for (; charset.length < num; ) {
        first = bin.readUshort(data, offset);
        offset += 2;
        var nLeft = 0;
        1 == format ? (nLeft = data[offset], offset++) : (nLeft = bin.readUshort(data, offset), offset += 2);
        for (i = 0; i <= nLeft; i++)
          charset.push(first), first++;
      }
    }
    return charset;
  }, Typr.CFF.readIndex = function(data, offset, inds) {
    var bin = Typr._bin, count = bin.readUshort(data, offset), offsize = data[offset += 2];
    if (offset++, 1 == offsize)
      for (var i = 0; i < count + 1; i++)
        inds.push(data[offset + i]);
    else if (2 == offsize)
      for (i = 0; i < count + 1; i++)
        inds.push(bin.readUshort(data, offset + 2 * i));
    else if (3 == offsize)
      for (i = 0; i < count + 1; i++)
        inds.push(16777215 & bin.readUint(data, offset + 3 * i - 1));
    else if (0 != count)
      throw "unsupported offset size: " + offsize + ", count: " + count;
    return (offset += (count + 1) * offsize) - 1;
  }, Typr.CFF.getCharString = function(data, offset, o) {
    var bin = Typr._bin, b0 = data[offset], b1 = data[offset + 1];
    data[offset + 2], data[offset + 3], data[offset + 4];
    var vs = 1, op = null, val = null;
    b0 <= 20 && (op = b0, vs = 1), 12 == b0 && (op = 100 * b0 + b1, vs = 2), 21 <= b0 && b0 <= 27 && (op = b0, vs = 1), 28 == b0 && (val = bin.readShort(data, offset + 1), vs = 3), 29 <= b0 && b0 <= 31 && (op = b0, vs = 1), 32 <= b0 && b0 <= 246 && (val = b0 - 139, vs = 1), 247 <= b0 && b0 <= 250 && (val = 256 * (b0 - 247) + b1 + 108, vs = 2), 251 <= b0 && b0 <= 254 && (val = 256 * -(b0 - 251) - b1 - 108, vs = 2), 255 == b0 && (val = bin.readInt(data, offset + 1) / 65535, vs = 5), o.val = null != val ? val : "o" + op, o.size = vs;
  }, Typr.CFF.readCharString = function(data, offset, length) {
    for (var end = offset + length, bin = Typr._bin, arr = []; offset < end; ) {
      var b0 = data[offset], b1 = data[offset + 1];
      data[offset + 2], data[offset + 3], data[offset + 4];
      var vs = 1, op = null, val = null;
      b0 <= 20 && (op = b0, vs = 1), 12 == b0 && (op = 100 * b0 + b1, vs = 2), 19 != b0 && 20 != b0 || (op = b0, vs = 2), 21 <= b0 && b0 <= 27 && (op = b0, vs = 1), 28 == b0 && (val = bin.readShort(data, offset + 1), vs = 3), 29 <= b0 && b0 <= 31 && (op = b0, vs = 1), 32 <= b0 && b0 <= 246 && (val = b0 - 139, vs = 1), 247 <= b0 && b0 <= 250 && (val = 256 * (b0 - 247) + b1 + 108, vs = 2), 251 <= b0 && b0 <= 254 && (val = 256 * -(b0 - 251) - b1 - 108, vs = 2), 255 == b0 && (val = bin.readInt(data, offset + 1) / 65535, vs = 5), arr.push(null != val ? val : "o" + op), offset += vs;
    }
    return arr;
  }, Typr.CFF.readDict = function(data, offset, end) {
    for (var bin = Typr._bin, dict = {}, carr = []; offset < end; ) {
      var b0 = data[offset], b1 = data[offset + 1];
      data[offset + 2], data[offset + 3], data[offset + 4];
      var vs = 1, key = null, val = null;
      if (28 == b0 && (val = bin.readShort(data, offset + 1), vs = 3), 29 == b0 && (val = bin.readInt(data, offset + 1), vs = 5), 32 <= b0 && b0 <= 246 && (val = b0 - 139, vs = 1), 247 <= b0 && b0 <= 250 && (val = 256 * (b0 - 247) + b1 + 108, vs = 2), 251 <= b0 && b0 <= 254 && (val = 256 * -(b0 - 251) - b1 - 108, vs = 2), 255 == b0)
        throw val = bin.readInt(data, offset + 1) / 65535, vs = 5, "unknown number";
      if (30 == b0) {
        var nibs = [];
        for (vs = 1; ; ) {
          var b = data[offset + vs];
          vs++;
          var nib0 = b >> 4, nib1 = 15 & b;
          if (15 != nib0 && nibs.push(nib0), 15 != nib1 && nibs.push(nib1), 15 == nib1)
            break;
        }
        for (var s = "", chars = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, ".", "e", "e-", "reserved", "-", "endOfNumber"], i = 0; i < nibs.length; i++)
          s += chars[nibs[i]];
        val = parseFloat(s);
      }
      if (b0 <= 21) {
        if (key = ["version", "Notice", "FullName", "FamilyName", "Weight", "FontBBox", "BlueValues", "OtherBlues", "FamilyBlues", "FamilyOtherBlues", "StdHW", "StdVW", "escape", "UniqueID", "XUID", "charset", "Encoding", "CharStrings", "Private", "Subrs", "defaultWidthX", "nominalWidthX"][b0], vs = 1, 12 == b0)
          key = ["Copyright", "isFixedPitch", "ItalicAngle", "UnderlinePosition", "UnderlineThickness", "PaintType", "CharstringType", "FontMatrix", "StrokeWidth", "BlueScale", "BlueShift", "BlueFuzz", "StemSnapH", "StemSnapV", "ForceBold", 0, 0, "LanguageGroup", "ExpansionFactor", "initialRandomSeed", "SyntheticBase", "PostScript", "BaseFontName", "BaseFontBlend", 0, 0, 0, 0, 0, 0, "ROS", "CIDFontVersion", "CIDFontRevision", "CIDFontType", "CIDCount", "UIDBase", "FDArray", "FDSelect", "FontName"][b1], vs = 2;
      }
      null != key ? (dict[key] = 1 == carr.length ? carr[0] : carr, carr = []) : carr.push(val), offset += vs;
    }
    return dict;
  }, Typr.cmap = {}, Typr.cmap.parse = function(data, offset, length) {
    data = new Uint8Array(data.buffer, offset, length), offset = 0;
    var bin = Typr._bin, obj = {};
    bin.readUshort(data, offset), offset += 2;
    var numTables = bin.readUshort(data, offset);
    offset += 2;
    var offs = [];
    obj.tables = [];
    for (var i = 0; i < numTables; i++) {
      var platformID = bin.readUshort(data, offset);
      offset += 2;
      var encodingID = bin.readUshort(data, offset);
      offset += 2;
      var noffset = bin.readUint(data, offset);
      offset += 4;
      var id = "p" + platformID + "e" + encodingID, tind = offs.indexOf(noffset);
      if (-1 == tind) {
        var subt;
        tind = obj.tables.length, offs.push(noffset);
        var format = bin.readUshort(data, noffset);
        0 == format ? subt = Typr.cmap.parse0(data, noffset) : 4 == format ? subt = Typr.cmap.parse4(data, noffset) : 6 == format ? subt = Typr.cmap.parse6(data, noffset) : 12 == format ? subt = Typr.cmap.parse12(data, noffset) : console.log("unknown format: " + format, platformID, encodingID, noffset), obj.tables.push(subt);
      }
      if (null != obj[id])
        throw "multiple tables for one platform+encoding";
      obj[id] = tind;
    }
    return obj;
  }, Typr.cmap.parse0 = function(data, offset) {
    var bin = Typr._bin, obj = {};
    obj.format = bin.readUshort(data, offset), offset += 2;
    var len = bin.readUshort(data, offset);
    offset += 2, bin.readUshort(data, offset), offset += 2, obj.map = [];
    for (var i = 0; i < len - 6; i++)
      obj.map.push(data[offset + i]);
    return obj;
  }, Typr.cmap.parse4 = function(data, offset) {
    var bin = Typr._bin, offset0 = offset, obj = {};
    obj.format = bin.readUshort(data, offset), offset += 2;
    var length = bin.readUshort(data, offset);
    offset += 2, bin.readUshort(data, offset), offset += 2;
    var segCountX2 = bin.readUshort(data, offset);
    offset += 2;
    var segCount = segCountX2 / 2;
    obj.searchRange = bin.readUshort(data, offset), offset += 2, obj.entrySelector = bin.readUshort(data, offset), offset += 2, obj.rangeShift = bin.readUshort(data, offset), offset += 2, obj.endCount = bin.readUshorts(data, offset, segCount), offset += 2 * segCount, offset += 2, obj.startCount = bin.readUshorts(data, offset, segCount), offset += 2 * segCount, obj.idDelta = [];
    for (var i = 0; i < segCount; i++)
      obj.idDelta.push(bin.readShort(data, offset)), offset += 2;
    for (obj.idRangeOffset = bin.readUshorts(data, offset, segCount), offset += 2 * segCount, obj.glyphIdArray = []; offset < offset0 + length; )
      obj.glyphIdArray.push(bin.readUshort(data, offset)), offset += 2;
    return obj;
  }, Typr.cmap.parse6 = function(data, offset) {
    var bin = Typr._bin, obj = {};
    obj.format = bin.readUshort(data, offset), offset += 2, bin.readUshort(data, offset), offset += 2, bin.readUshort(data, offset), offset += 2, obj.firstCode = bin.readUshort(data, offset), offset += 2;
    var entryCount = bin.readUshort(data, offset);
    offset += 2, obj.glyphIdArray = [];
    for (var i = 0; i < entryCount; i++)
      obj.glyphIdArray.push(bin.readUshort(data, offset)), offset += 2;
    return obj;
  }, Typr.cmap.parse12 = function(data, offset) {
    var bin = Typr._bin, obj = {};
    obj.format = bin.readUshort(data, offset), offset += 2, offset += 2, bin.readUint(data, offset), offset += 4, bin.readUint(data, offset), offset += 4;
    var nGroups = bin.readUint(data, offset);
    offset += 4, obj.groups = [];
    for (var i = 0; i < nGroups; i++) {
      var off = offset + 12 * i, startCharCode = bin.readUint(data, off + 0), endCharCode = bin.readUint(data, off + 4), startGlyphID = bin.readUint(data, off + 8);
      obj.groups.push([startCharCode, endCharCode, startGlyphID]);
    }
    return obj;
  }, Typr.glyf = {}, Typr.glyf.parse = function(data, offset, length, font) {
    for (var obj = [], g = 0; g < font.maxp.numGlyphs; g++)
      obj.push(null);
    return obj;
  }, Typr.glyf._parseGlyf = function(font, g) {
    var bin = Typr._bin, data = font._data, offset = Typr._tabOffset(data, "glyf") + font.loca[g];
    if (font.loca[g] == font.loca[g + 1])
      return null;
    var gl = {};
    if (gl.noc = bin.readShort(data, offset), offset += 2, gl.xMin = bin.readShort(data, offset), offset += 2, gl.yMin = bin.readShort(data, offset), offset += 2, gl.xMax = bin.readShort(data, offset), offset += 2, gl.yMax = bin.readShort(data, offset), offset += 2, gl.xMin >= gl.xMax || gl.yMin >= gl.yMax)
      return null;
    if (gl.noc > 0) {
      gl.endPts = [];
      for (var i = 0; i < gl.noc; i++)
        gl.endPts.push(bin.readUshort(data, offset)), offset += 2;
      var instructionLength = bin.readUshort(data, offset);
      if (offset += 2, data.length - offset < instructionLength)
        return null;
      gl.instructions = bin.readBytes(data, offset, instructionLength), offset += instructionLength;
      var crdnum = gl.endPts[gl.noc - 1] + 1;
      gl.flags = [];
      for (i = 0; i < crdnum; i++) {
        var flag = data[offset];
        if (offset++, gl.flags.push(flag), 0 != (8 & flag)) {
          var rep = data[offset];
          offset++;
          for (var j = 0; j < rep; j++)
            gl.flags.push(flag), i++;
        }
      }
      gl.xs = [];
      for (i = 0; i < crdnum; i++) {
        var i8 = 0 != (2 & gl.flags[i]), same = 0 != (16 & gl.flags[i]);
        i8 ? (gl.xs.push(same ? data[offset] : -data[offset]), offset++) : same ? gl.xs.push(0) : (gl.xs.push(bin.readShort(data, offset)), offset += 2);
      }
      gl.ys = [];
      for (i = 0; i < crdnum; i++) {
        i8 = 0 != (4 & gl.flags[i]), same = 0 != (32 & gl.flags[i]);
        i8 ? (gl.ys.push(same ? data[offset] : -data[offset]), offset++) : same ? gl.ys.push(0) : (gl.ys.push(bin.readShort(data, offset)), offset += 2);
      }
      var x = 0, y = 0;
      for (i = 0; i < crdnum; i++)
        x += gl.xs[i], y += gl.ys[i], gl.xs[i] = x, gl.ys[i] = y;
    } else {
      var flags;
      gl.parts = [];
      do {
        flags = bin.readUshort(data, offset), offset += 2;
        var part = { m: { a: 1, b: 0, c: 0, d: 1, tx: 0, ty: 0 }, p1: -1, p2: -1 };
        if (gl.parts.push(part), part.glyphIndex = bin.readUshort(data, offset), offset += 2, 1 & flags) {
          var arg1 = bin.readShort(data, offset);
          offset += 2;
          var arg2 = bin.readShort(data, offset);
          offset += 2;
        } else {
          arg1 = bin.readInt8(data, offset);
          offset++;
          arg2 = bin.readInt8(data, offset);
          offset++;
        }
        2 & flags ? (part.m.tx = arg1, part.m.ty = arg2) : (part.p1 = arg1, part.p2 = arg2), 8 & flags ? (part.m.a = part.m.d = bin.readF2dot14(data, offset), offset += 2) : 64 & flags ? (part.m.a = bin.readF2dot14(data, offset), offset += 2, part.m.d = bin.readF2dot14(data, offset), offset += 2) : 128 & flags && (part.m.a = bin.readF2dot14(data, offset), offset += 2, part.m.b = bin.readF2dot14(data, offset), offset += 2, part.m.c = bin.readF2dot14(data, offset), offset += 2, part.m.d = bin.readF2dot14(data, offset), offset += 2);
      } while (32 & flags);
      if (256 & flags) {
        var numInstr = bin.readUshort(data, offset);
        offset += 2, gl.instr = [];
        for (i = 0; i < numInstr; i++)
          gl.instr.push(data[offset]), offset++;
      }
    }
    return gl;
  }, Typr.GPOS = {}, Typr.GPOS.parse = function(data, offset, length, font) {
    return Typr._lctf.parse(data, offset, length, font, Typr.GPOS.subt);
  }, Typr.GPOS.subt = function(data, ltype, offset) {
    if (2 != ltype)
      return null;
    var bin = Typr._bin, offset0 = offset, tab = {};
    tab.format = bin.readUshort(data, offset), offset += 2;
    var covOff = bin.readUshort(data, offset);
    offset += 2, tab.coverage = Typr._lctf.readCoverage(data, covOff + offset0), tab.valFmt1 = bin.readUshort(data, offset), offset += 2, tab.valFmt2 = bin.readUshort(data, offset), offset += 2;
    var ones1 = Typr._lctf.numOfOnes(tab.valFmt1), ones2 = Typr._lctf.numOfOnes(tab.valFmt2);
    if (1 == tab.format) {
      tab.pairsets = [];
      var count = bin.readUshort(data, offset);
      offset += 2;
      for (var i = 0; i < count; i++) {
        var psoff = bin.readUshort(data, offset);
        offset += 2, psoff += offset0;
        var pvcount = bin.readUshort(data, psoff);
        psoff += 2;
        for (var arr = [], j = 0; j < pvcount; j++) {
          var gid2 = bin.readUshort(data, psoff);
          psoff += 2, 0 != tab.valFmt1 && (value1 = Typr._lctf.readValueRecord(data, psoff, tab.valFmt1), psoff += 2 * ones1), 0 != tab.valFmt2 && (value2 = Typr._lctf.readValueRecord(data, psoff, tab.valFmt2), psoff += 2 * ones2), arr.push({ gid2, val1: value1, val2: value2 });
        }
        tab.pairsets.push(arr);
      }
    }
    if (2 == tab.format) {
      var classDef1 = bin.readUshort(data, offset);
      offset += 2;
      var classDef2 = bin.readUshort(data, offset);
      offset += 2;
      var class1Count = bin.readUshort(data, offset);
      offset += 2;
      var class2Count = bin.readUshort(data, offset);
      offset += 2, tab.classDef1 = Typr._lctf.readClassDef(data, offset0 + classDef1), tab.classDef2 = Typr._lctf.readClassDef(data, offset0 + classDef2), tab.matrix = [];
      for (i = 0; i < class1Count; i++) {
        var row = [];
        for (j = 0; j < class2Count; j++) {
          var value1 = null, value2 = null;
          0 != tab.valFmt1 && (value1 = Typr._lctf.readValueRecord(data, offset, tab.valFmt1), offset += 2 * ones1), 0 != tab.valFmt2 && (value2 = Typr._lctf.readValueRecord(data, offset, tab.valFmt2), offset += 2 * ones2), row.push({ val1: value1, val2: value2 });
        }
        tab.matrix.push(row);
      }
    }
    return tab;
  }, Typr.GSUB = {}, Typr.GSUB.parse = function(data, offset, length, font) {
    return Typr._lctf.parse(data, offset, length, font, Typr.GSUB.subt);
  }, Typr.GSUB.subt = function(data, ltype, offset) {
    var bin = Typr._bin, offset0 = offset, tab = {};
    if (1 != ltype && 4 != ltype && 5 != ltype)
      return null;
    tab.fmt = bin.readUshort(data, offset), offset += 2;
    var covOff = bin.readUshort(data, offset);
    if (offset += 2, tab.coverage = Typr._lctf.readCoverage(data, covOff + offset0), 1 == ltype) {
      if (1 == tab.fmt)
        tab.delta = bin.readShort(data, offset), offset += 2;
      else if (2 == tab.fmt) {
        var cnt = bin.readUshort(data, offset);
        offset += 2, tab.newg = bin.readUshorts(data, offset, cnt), offset += 2 * tab.newg.length;
      }
    } else if (4 == ltype) {
      tab.vals = [];
      cnt = bin.readUshort(data, offset);
      offset += 2;
      for (var i = 0; i < cnt; i++) {
        var loff = bin.readUshort(data, offset);
        offset += 2, tab.vals.push(Typr.GSUB.readLigatureSet(data, offset0 + loff));
      }
    } else if (5 == ltype)
      if (2 == tab.fmt) {
        var cDefOffset = bin.readUshort(data, offset);
        offset += 2, tab.cDef = Typr._lctf.readClassDef(data, offset0 + cDefOffset), tab.scset = [];
        var subClassSetCount = bin.readUshort(data, offset);
        offset += 2;
        for (i = 0; i < subClassSetCount; i++) {
          var scsOff = bin.readUshort(data, offset);
          offset += 2, tab.scset.push(0 == scsOff ? null : Typr.GSUB.readSubClassSet(data, offset0 + scsOff));
        }
      } else
        console.log("unknown table format", tab.fmt);
    return tab;
  }, Typr.GSUB.readSubClassSet = function(data, offset) {
    var rUs = Typr._bin.readUshort, offset0 = offset, lset = [], cnt = rUs(data, offset);
    offset += 2;
    for (var i = 0; i < cnt; i++) {
      var loff = rUs(data, offset);
      offset += 2, lset.push(Typr.GSUB.readSubClassRule(data, offset0 + loff));
    }
    return lset;
  }, Typr.GSUB.readSubClassRule = function(data, offset) {
    var rUs = Typr._bin.readUshort, rule = {}, gcount = rUs(data, offset), scount = rUs(data, offset += 2);
    offset += 2, rule.input = [];
    for (var i = 0; i < gcount - 1; i++)
      rule.input.push(rUs(data, offset)), offset += 2;
    return rule.substLookupRecords = Typr.GSUB.readSubstLookupRecords(data, offset, scount), rule;
  }, Typr.GSUB.readSubstLookupRecords = function(data, offset, cnt) {
    for (var rUs = Typr._bin.readUshort, out = [], i = 0; i < cnt; i++)
      out.push(rUs(data, offset), rUs(data, offset + 2)), offset += 4;
    return out;
  }, Typr.GSUB.readChainSubClassSet = function(data, offset) {
    var bin = Typr._bin, offset0 = offset, lset = [], cnt = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < cnt; i++) {
      var loff = bin.readUshort(data, offset);
      offset += 2, lset.push(Typr.GSUB.readChainSubClassRule(data, offset0 + loff));
    }
    return lset;
  }, Typr.GSUB.readChainSubClassRule = function(data, offset) {
    for (var bin = Typr._bin, rule = {}, pps = ["backtrack", "input", "lookahead"], pi = 0; pi < pps.length; pi++) {
      var cnt = bin.readUshort(data, offset);
      offset += 2, 1 == pi && cnt--, rule[pps[pi]] = bin.readUshorts(data, offset, cnt), offset += 2 * rule[pps[pi]].length;
    }
    cnt = bin.readUshort(data, offset);
    return offset += 2, rule.subst = bin.readUshorts(data, offset, 2 * cnt), offset += 2 * rule.subst.length, rule;
  }, Typr.GSUB.readLigatureSet = function(data, offset) {
    var bin = Typr._bin, offset0 = offset, lset = [], lcnt = bin.readUshort(data, offset);
    offset += 2;
    for (var j = 0; j < lcnt; j++) {
      var loff = bin.readUshort(data, offset);
      offset += 2, lset.push(Typr.GSUB.readLigature(data, offset0 + loff));
    }
    return lset;
  }, Typr.GSUB.readLigature = function(data, offset) {
    var bin = Typr._bin, lig = { chain: [] };
    lig.nglyph = bin.readUshort(data, offset), offset += 2;
    var ccnt = bin.readUshort(data, offset);
    offset += 2;
    for (var k = 0; k < ccnt - 1; k++)
      lig.chain.push(bin.readUshort(data, offset)), offset += 2;
    return lig;
  }, Typr.head = {}, Typr.head.parse = function(data, offset, length) {
    var bin = Typr._bin, obj = {};
    return bin.readFixed(data, offset), offset += 4, obj.fontRevision = bin.readFixed(data, offset), offset += 4, bin.readUint(data, offset), offset += 4, bin.readUint(data, offset), offset += 4, obj.flags = bin.readUshort(data, offset), offset += 2, obj.unitsPerEm = bin.readUshort(data, offset), offset += 2, obj.created = bin.readUint64(data, offset), offset += 8, obj.modified = bin.readUint64(data, offset), offset += 8, obj.xMin = bin.readShort(data, offset), offset += 2, obj.yMin = bin.readShort(data, offset), offset += 2, obj.xMax = bin.readShort(data, offset), offset += 2, obj.yMax = bin.readShort(data, offset), offset += 2, obj.macStyle = bin.readUshort(data, offset), offset += 2, obj.lowestRecPPEM = bin.readUshort(data, offset), offset += 2, obj.fontDirectionHint = bin.readShort(data, offset), offset += 2, obj.indexToLocFormat = bin.readShort(data, offset), offset += 2, obj.glyphDataFormat = bin.readShort(data, offset), offset += 2, obj;
  }, Typr.hhea = {}, Typr.hhea.parse = function(data, offset, length) {
    var bin = Typr._bin, obj = {};
    return bin.readFixed(data, offset), offset += 4, obj.ascender = bin.readShort(data, offset), offset += 2, obj.descender = bin.readShort(data, offset), offset += 2, obj.lineGap = bin.readShort(data, offset), offset += 2, obj.advanceWidthMax = bin.readUshort(data, offset), offset += 2, obj.minLeftSideBearing = bin.readShort(data, offset), offset += 2, obj.minRightSideBearing = bin.readShort(data, offset), offset += 2, obj.xMaxExtent = bin.readShort(data, offset), offset += 2, obj.caretSlopeRise = bin.readShort(data, offset), offset += 2, obj.caretSlopeRun = bin.readShort(data, offset), offset += 2, obj.caretOffset = bin.readShort(data, offset), offset += 2, offset += 8, obj.metricDataFormat = bin.readShort(data, offset), offset += 2, obj.numberOfHMetrics = bin.readUshort(data, offset), offset += 2, obj;
  }, Typr.hmtx = {}, Typr.hmtx.parse = function(data, offset, length, font) {
    for (var bin = Typr._bin, obj = { aWidth: [], lsBearing: [] }, aw = 0, lsb = 0, i = 0; i < font.maxp.numGlyphs; i++)
      i < font.hhea.numberOfHMetrics && (aw = bin.readUshort(data, offset), offset += 2, lsb = bin.readShort(data, offset), offset += 2), obj.aWidth.push(aw), obj.lsBearing.push(lsb);
    return obj;
  }, Typr.kern = {}, Typr.kern.parse = function(data, offset, length, font) {
    var bin = Typr._bin, version = bin.readUshort(data, offset);
    if (offset += 2, 1 == version)
      return Typr.kern.parseV1(data, offset - 2, length, font);
    var nTables = bin.readUshort(data, offset);
    offset += 2;
    for (var map = { glyph1: [], rval: [] }, i = 0; i < nTables; i++) {
      offset += 2;
      length = bin.readUshort(data, offset);
      offset += 2;
      var coverage = bin.readUshort(data, offset);
      offset += 2;
      var format = coverage >>> 8;
      if (0 != (format &= 15))
        throw "unknown kern table format: " + format;
      offset = Typr.kern.readFormat0(data, offset, map);
    }
    return map;
  }, Typr.kern.parseV1 = function(data, offset, length, font) {
    var bin = Typr._bin;
    bin.readFixed(data, offset), offset += 4;
    var nTables = bin.readUint(data, offset);
    offset += 4;
    for (var map = { glyph1: [], rval: [] }, i = 0; i < nTables; i++) {
      bin.readUint(data, offset), offset += 4;
      var coverage = bin.readUshort(data, offset);
      offset += 2, bin.readUshort(data, offset), offset += 2;
      var format = coverage >>> 8;
      if (0 != (format &= 15))
        throw "unknown kern table format: " + format;
      offset = Typr.kern.readFormat0(data, offset, map);
    }
    return map;
  }, Typr.kern.readFormat0 = function(data, offset, map) {
    var bin = Typr._bin, pleft = -1, nPairs = bin.readUshort(data, offset);
    offset += 2, bin.readUshort(data, offset), offset += 2, bin.readUshort(data, offset), offset += 2, bin.readUshort(data, offset), offset += 2;
    for (var j = 0; j < nPairs; j++) {
      var left = bin.readUshort(data, offset);
      offset += 2;
      var right = bin.readUshort(data, offset);
      offset += 2;
      var value = bin.readShort(data, offset);
      offset += 2, left != pleft && (map.glyph1.push(left), map.rval.push({ glyph2: [], vals: [] }));
      var rval = map.rval[map.rval.length - 1];
      rval.glyph2.push(right), rval.vals.push(value), pleft = left;
    }
    return offset;
  }, Typr.loca = {}, Typr.loca.parse = function(data, offset, length, font) {
    var bin = Typr._bin, obj = [], ver = font.head.indexToLocFormat, len = font.maxp.numGlyphs + 1;
    if (0 == ver)
      for (var i = 0; i < len; i++)
        obj.push(bin.readUshort(data, offset + (i << 1)) << 1);
    if (1 == ver)
      for (i = 0; i < len; i++)
        obj.push(bin.readUint(data, offset + (i << 2)));
    return obj;
  }, Typr.maxp = {}, Typr.maxp.parse = function(data, offset, length) {
    var bin = Typr._bin, obj = {}, ver = bin.readUint(data, offset);
    return offset += 4, obj.numGlyphs = bin.readUshort(data, offset), offset += 2, 65536 == ver && (obj.maxPoints = bin.readUshort(data, offset), offset += 2, obj.maxContours = bin.readUshort(data, offset), offset += 2, obj.maxCompositePoints = bin.readUshort(data, offset), offset += 2, obj.maxCompositeContours = bin.readUshort(data, offset), offset += 2, obj.maxZones = bin.readUshort(data, offset), offset += 2, obj.maxTwilightPoints = bin.readUshort(data, offset), offset += 2, obj.maxStorage = bin.readUshort(data, offset), offset += 2, obj.maxFunctionDefs = bin.readUshort(data, offset), offset += 2, obj.maxInstructionDefs = bin.readUshort(data, offset), offset += 2, obj.maxStackElements = bin.readUshort(data, offset), offset += 2, obj.maxSizeOfInstructions = bin.readUshort(data, offset), offset += 2, obj.maxComponentElements = bin.readUshort(data, offset), offset += 2, obj.maxComponentDepth = bin.readUshort(data, offset), offset += 2), obj;
  }, Typr.name = {}, Typr.name.parse = function(data, offset, length) {
    var bin = Typr._bin, obj = {};
    bin.readUshort(data, offset), offset += 2;
    var count = bin.readUshort(data, offset);
    offset += 2, bin.readUshort(data, offset);
    for (var tname, offset0 = offset += 2, i = 0; i < count; i++) {
      var platformID = bin.readUshort(data, offset);
      offset += 2;
      var encodingID = bin.readUshort(data, offset);
      offset += 2;
      var languageID = bin.readUshort(data, offset);
      offset += 2;
      var nameID = bin.readUshort(data, offset);
      offset += 2;
      length = bin.readUshort(data, offset);
      offset += 2;
      var noffset = bin.readUshort(data, offset);
      offset += 2;
      var plat = "p" + platformID;
      null == obj[plat] && (obj[plat] = {});
      var str, cname = ["copyright", "fontFamily", "fontSubfamily", "ID", "fullName", "version", "postScriptName", "trademark", "manufacturer", "designer", "description", "urlVendor", "urlDesigner", "licence", "licenceURL", "---", "typoFamilyName", "typoSubfamilyName", "compatibleFull", "sampleText", "postScriptCID", "wwsFamilyName", "wwsSubfamilyName", "lightPalette", "darkPalette"][nameID], soff = offset0 + 12 * count + noffset;
      if (0 == platformID)
        str = bin.readUnicode(data, soff, length / 2);
      else if (3 == platformID && 0 == encodingID)
        str = bin.readUnicode(data, soff, length / 2);
      else if (0 == encodingID)
        str = bin.readASCII(data, soff, length);
      else if (1 == encodingID)
        str = bin.readUnicode(data, soff, length / 2);
      else if (3 == encodingID)
        str = bin.readUnicode(data, soff, length / 2);
      else {
        if (1 != platformID)
          throw "unknown encoding " + encodingID + ", platformID: " + platformID;
        str = bin.readASCII(data, soff, length), console.log("reading unknown MAC encoding " + encodingID + " as ASCII");
      }
      obj[plat][cname] = str, obj[plat]._lang = languageID;
    }
    for (var p in obj)
      if (null != obj[p].postScriptName && 1033 == obj[p]._lang)
        return obj[p];
    for (var p in obj)
      if (null != obj[p].postScriptName && 3084 == obj[p]._lang)
        return obj[p];
    for (var p in obj)
      if (null != obj[p].postScriptName)
        return obj[p];
    for (var p in obj) {
      tname = p;
      break;
    }
    return console.log("returning name table with languageID " + obj[tname]._lang), obj[tname];
  }, Typr["OS/2"] = {}, Typr["OS/2"].parse = function(data, offset, length) {
    var ver = Typr._bin.readUshort(data, offset);
    offset += 2;
    var obj = {};
    if (0 == ver)
      Typr["OS/2"].version0(data, offset, obj);
    else if (1 == ver)
      Typr["OS/2"].version1(data, offset, obj);
    else if (2 == ver || 3 == ver || 4 == ver)
      Typr["OS/2"].version2(data, offset, obj);
    else {
      if (5 != ver)
        throw "unknown OS/2 table version: " + ver;
      Typr["OS/2"].version5(data, offset, obj);
    }
    return obj;
  }, Typr["OS/2"].version0 = function(data, offset, obj) {
    var bin = Typr._bin;
    return obj.xAvgCharWidth = bin.readShort(data, offset), offset += 2, obj.usWeightClass = bin.readUshort(data, offset), offset += 2, obj.usWidthClass = bin.readUshort(data, offset), offset += 2, obj.fsType = bin.readUshort(data, offset), offset += 2, obj.ySubscriptXSize = bin.readShort(data, offset), offset += 2, obj.ySubscriptYSize = bin.readShort(data, offset), offset += 2, obj.ySubscriptXOffset = bin.readShort(data, offset), offset += 2, obj.ySubscriptYOffset = bin.readShort(data, offset), offset += 2, obj.ySuperscriptXSize = bin.readShort(data, offset), offset += 2, obj.ySuperscriptYSize = bin.readShort(data, offset), offset += 2, obj.ySuperscriptXOffset = bin.readShort(data, offset), offset += 2, obj.ySuperscriptYOffset = bin.readShort(data, offset), offset += 2, obj.yStrikeoutSize = bin.readShort(data, offset), offset += 2, obj.yStrikeoutPosition = bin.readShort(data, offset), offset += 2, obj.sFamilyClass = bin.readShort(data, offset), offset += 2, obj.panose = bin.readBytes(data, offset, 10), offset += 10, obj.ulUnicodeRange1 = bin.readUint(data, offset), offset += 4, obj.ulUnicodeRange2 = bin.readUint(data, offset), offset += 4, obj.ulUnicodeRange3 = bin.readUint(data, offset), offset += 4, obj.ulUnicodeRange4 = bin.readUint(data, offset), offset += 4, obj.achVendID = [bin.readInt8(data, offset), bin.readInt8(data, offset + 1), bin.readInt8(data, offset + 2), bin.readInt8(data, offset + 3)], offset += 4, obj.fsSelection = bin.readUshort(data, offset), offset += 2, obj.usFirstCharIndex = bin.readUshort(data, offset), offset += 2, obj.usLastCharIndex = bin.readUshort(data, offset), offset += 2, obj.sTypoAscender = bin.readShort(data, offset), offset += 2, obj.sTypoDescender = bin.readShort(data, offset), offset += 2, obj.sTypoLineGap = bin.readShort(data, offset), offset += 2, obj.usWinAscent = bin.readUshort(data, offset), offset += 2, obj.usWinDescent = bin.readUshort(data, offset), offset += 2;
  }, Typr["OS/2"].version1 = function(data, offset, obj) {
    var bin = Typr._bin;
    return offset = Typr["OS/2"].version0(data, offset, obj), obj.ulCodePageRange1 = bin.readUint(data, offset), offset += 4, obj.ulCodePageRange2 = bin.readUint(data, offset), offset += 4;
  }, Typr["OS/2"].version2 = function(data, offset, obj) {
    var bin = Typr._bin;
    return offset = Typr["OS/2"].version1(data, offset, obj), obj.sxHeight = bin.readShort(data, offset), offset += 2, obj.sCapHeight = bin.readShort(data, offset), offset += 2, obj.usDefault = bin.readUshort(data, offset), offset += 2, obj.usBreak = bin.readUshort(data, offset), offset += 2, obj.usMaxContext = bin.readUshort(data, offset), offset += 2;
  }, Typr["OS/2"].version5 = function(data, offset, obj) {
    var bin = Typr._bin;
    return offset = Typr["OS/2"].version2(data, offset, obj), obj.usLowerOpticalPointSize = bin.readUshort(data, offset), offset += 2, obj.usUpperOpticalPointSize = bin.readUshort(data, offset), offset += 2;
  }, Typr.post = {}, Typr.post.parse = function(data, offset, length) {
    var bin = Typr._bin, obj = {};
    return obj.version = bin.readFixed(data, offset), offset += 4, obj.italicAngle = bin.readFixed(data, offset), offset += 4, obj.underlinePosition = bin.readShort(data, offset), offset += 2, obj.underlineThickness = bin.readShort(data, offset), offset += 2, obj;
  }, Typr.SVG = {}, Typr.SVG.parse = function(data, offset, length) {
    var bin = Typr._bin, obj = { entries: [] }, offset0 = offset;
    bin.readUshort(data, offset), offset += 2;
    var svgDocIndexOffset = bin.readUint(data, offset);
    offset += 4, bin.readUint(data, offset), offset += 4, offset = svgDocIndexOffset + offset0;
    var numEntries = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < numEntries; i++) {
      var startGlyphID = bin.readUshort(data, offset);
      offset += 2;
      var endGlyphID = bin.readUshort(data, offset);
      offset += 2;
      var svgDocOffset = bin.readUint(data, offset);
      offset += 4;
      var svgDocLength = bin.readUint(data, offset);
      offset += 4;
      for (var sbuf = new Uint8Array(data.buffer, offset0 + svgDocOffset + svgDocIndexOffset, svgDocLength), svg = bin.readUTF8(sbuf, 0, sbuf.length), f = startGlyphID; f <= endGlyphID; f++)
        obj.entries[f] = svg;
    }
    return obj;
  }, Typr.SVG.toPath = function(str) {
    var pth = { cmds: [], crds: [] };
    if (null == str)
      return pth;
    for (var svg = new DOMParser().parseFromString(str, "image/svg+xml").firstChild; "svg" != svg.tagName; )
      svg = svg.nextSibling;
    var vb = svg.getAttribute("viewBox");
    vb = vb ? vb.trim().split(" ").map(parseFloat) : [0, 0, 1e3, 1e3], Typr.SVG._toPath(svg.children, pth);
    for (var i = 0; i < pth.crds.length; i += 2) {
      var x = pth.crds[i], y = pth.crds[i + 1];
      x -= vb[0], y = -(y -= vb[1]), pth.crds[i] = x, pth.crds[i + 1] = y;
    }
    return pth;
  }, Typr.SVG._toPath = function(nds, pth, fill) {
    for (var ni = 0; ni < nds.length; ni++) {
      var nd = nds[ni], tn = nd.tagName, cfl = nd.getAttribute("fill");
      if (null == cfl && (cfl = fill), "g" == tn)
        Typr.SVG._toPath(nd.children, pth, cfl);
      else if ("path" == tn) {
        pth.cmds.push(cfl || "#000000");
        var d = nd.getAttribute("d"), toks = Typr.SVG._tokens(d);
        Typr.SVG._toksToPath(toks, pth), pth.cmds.push("X");
      } else
        "defs" == tn || console.log(tn, nd);
    }
  }, Typr.SVG._tokens = function(d) {
    for (var ts = [], off = 0, rn = false, cn = ""; off < d.length; ) {
      var cc = d.charCodeAt(off), ch = d.charAt(off);
      off++;
      var isNum = 48 <= cc && cc <= 57 || "." == ch || "-" == ch;
      rn ? "-" == ch ? (ts.push(parseFloat(cn)), cn = ch) : isNum ? cn += ch : (ts.push(parseFloat(cn)), "," != ch && " " != ch && ts.push(ch), rn = false) : isNum ? (cn = ch, rn = true) : "," != ch && " " != ch && ts.push(ch);
    }
    return rn && ts.push(parseFloat(cn)), ts;
  }, Typr.SVG._toksToPath = function(ts, pth) {
    for (var i = 0, x = 0, y = 0, ox = 0, oy = 0, pc = { M: 2, L: 2, H: 1, V: 1, S: 4, C: 6 }, cmds = pth.cmds, crds = pth.crds; i < ts.length; ) {
      var cmd = ts[i];
      if (i++, "z" == cmd)
        cmds.push("Z"), x = ox, y = oy;
      else
        for (var cmu = cmd.toUpperCase(), ps = pc[cmu], reps = Typr.SVG._reps(ts, i, ps), j = 0; j < reps; j++) {
          var xi = 0, yi = 0;
          if (cmd != cmu && (xi = x, yi = y), "M" == cmu)
            x = xi + ts[i++], y = yi + ts[i++], cmds.push("M"), crds.push(x, y), ox = x, oy = y;
          else if ("L" == cmu)
            x = xi + ts[i++], y = yi + ts[i++], cmds.push("L"), crds.push(x, y);
          else if ("H" == cmu)
            x = xi + ts[i++], cmds.push("L"), crds.push(x, y);
          else if ("V" == cmu)
            y = yi + ts[i++], cmds.push("L"), crds.push(x, y);
          else if ("C" == cmu) {
            var x1 = xi + ts[i++], y1 = yi + ts[i++], x2 = xi + ts[i++], y2 = yi + ts[i++], x3 = xi + ts[i++], y3 = yi + ts[i++];
            cmds.push("C"), crds.push(x1, y1, x2, y2, x3, y3), x = x3, y = y3;
          } else if ("S" == cmu) {
            var co = Math.max(crds.length - 4, 0);
            x1 = x + x - crds[co], y1 = y + y - crds[co + 1], x2 = xi + ts[i++], y2 = yi + ts[i++], x3 = xi + ts[i++], y3 = yi + ts[i++];
            cmds.push("C"), crds.push(x1, y1, x2, y2, x3, y3), x = x3, y = y3;
          } else
            console.log("Unknown SVG command " + cmd);
        }
    }
  }, Typr.SVG._reps = function(ts, off, ps) {
    for (var i = off; i < ts.length && "string" != typeof ts[i]; )
      i += ps;
    return (i - off) / ps;
  }, null == Typr && (Typr = {}), null == Typr.U && (Typr.U = {}), Typr.U.codeToGlyph = function(font, code) {
    var cmap = font.cmap, tind = -1;
    if (null != cmap.p0e4 ? tind = cmap.p0e4 : null != cmap.p3e1 ? tind = cmap.p3e1 : null != cmap.p1e0 && (tind = cmap.p1e0), -1 == tind)
      throw "no familiar platform and encoding!";
    var tab = cmap.tables[tind];
    if (0 == tab.format)
      return code >= tab.map.length ? 0 : tab.map[code];
    if (4 == tab.format) {
      for (var sind = -1, i = 0; i < tab.endCount.length; i++)
        if (code <= tab.endCount[i]) {
          sind = i;
          break;
        }
      if (-1 == sind)
        return 0;
      if (tab.startCount[sind] > code)
        return 0;
      return 65535 & (0 != tab.idRangeOffset[sind] ? tab.glyphIdArray[code - tab.startCount[sind] + (tab.idRangeOffset[sind] >> 1) - (tab.idRangeOffset.length - sind)] : code + tab.idDelta[sind]);
    }
    if (12 == tab.format) {
      if (code > tab.groups[tab.groups.length - 1][1])
        return 0;
      for (i = 0; i < tab.groups.length; i++) {
        var grp = tab.groups[i];
        if (grp[0] <= code && code <= grp[1])
          return grp[2] + (code - grp[0]);
      }
      return 0;
    }
    throw "unknown cmap table format " + tab.format;
  }, Typr.U.glyphToPath = function(font, gid) {
    var path = { cmds: [], crds: [] };
    if (font.SVG && font.SVG.entries[gid]) {
      var p = font.SVG.entries[gid];
      return null == p ? path : ("string" == typeof p && (p = Typr.SVG.toPath(p), font.SVG.entries[gid] = p), p);
    }
    if (font.CFF) {
      var state = { x: 0, y: 0, stack: [], nStems: 0, haveWidth: false, width: font.CFF.Private ? font.CFF.Private.defaultWidthX : 0, open: false };
      Typr.U._drawCFF(font.CFF.CharStrings[gid], state, font.CFF, path);
    } else
      font.glyf && Typr.U._drawGlyf(gid, font, path);
    return path;
  }, Typr.U._drawGlyf = function(gid, font, path) {
    var gl = font.glyf[gid];
    null == gl && (gl = font.glyf[gid] = Typr.glyf._parseGlyf(font, gid)), null != gl && (gl.noc > -1 ? Typr.U._simpleGlyph(gl, path) : Typr.U._compoGlyph(gl, font, path));
  }, Typr.U._simpleGlyph = function(gl, p) {
    for (var c = 0; c < gl.noc; c++) {
      for (var i0 = 0 == c ? 0 : gl.endPts[c - 1] + 1, il = gl.endPts[c], i = i0; i <= il; i++) {
        var pr = i == i0 ? il : i - 1, nx = i == il ? i0 : i + 1, onCurve = 1 & gl.flags[i], prOnCurve = 1 & gl.flags[pr], nxOnCurve = 1 & gl.flags[nx], x = gl.xs[i], y = gl.ys[i];
        if (i == i0)
          if (onCurve) {
            if (!prOnCurve) {
              Typr.U.P.moveTo(p, x, y);
              continue;
            }
            Typr.U.P.moveTo(p, gl.xs[pr], gl.ys[pr]);
          } else
            prOnCurve ? Typr.U.P.moveTo(p, gl.xs[pr], gl.ys[pr]) : Typr.U.P.moveTo(p, (gl.xs[pr] + x) / 2, (gl.ys[pr] + y) / 2);
        onCurve ? prOnCurve && Typr.U.P.lineTo(p, x, y) : nxOnCurve ? Typr.U.P.qcurveTo(p, x, y, gl.xs[nx], gl.ys[nx]) : Typr.U.P.qcurveTo(p, x, y, (x + gl.xs[nx]) / 2, (y + gl.ys[nx]) / 2);
      }
      Typr.U.P.closePath(p);
    }
  }, Typr.U._compoGlyph = function(gl, font, p) {
    for (var j = 0; j < gl.parts.length; j++) {
      var path = { cmds: [], crds: [] }, prt = gl.parts[j];
      Typr.U._drawGlyf(prt.glyphIndex, font, path);
      for (var m = prt.m, i = 0; i < path.crds.length; i += 2) {
        var x = path.crds[i], y = path.crds[i + 1];
        p.crds.push(x * m.a + y * m.b + m.tx), p.crds.push(x * m.c + y * m.d + m.ty);
      }
      for (i = 0; i < path.cmds.length; i++)
        p.cmds.push(path.cmds[i]);
    }
  }, Typr.U._getGlyphClass = function(g, cd) {
    var intr = Typr._lctf.getInterval(cd, g);
    return -1 == intr ? 0 : cd[intr + 2];
  }, Typr.U.getPairAdjustment = function(font, g1, g2) {
    if (font.GPOS) {
      for (var ltab = null, i = 0; i < font.GPOS.featureList.length; i++) {
        var fl = font.GPOS.featureList[i];
        if ("kern" == fl.tag)
          for (var j = 0; j < fl.tab.length; j++)
            2 == font.GPOS.lookupList[fl.tab[j]].ltype && (ltab = font.GPOS.lookupList[fl.tab[j]]);
      }
      if (ltab)
        for (i = 0; i < ltab.tabs.length; i++) {
          var tab = ltab.tabs[i], ind = Typr._lctf.coverageIndex(tab.coverage, g1);
          if (-1 != ind) {
            if (1 == tab.format) {
              var right = tab.pairsets[ind];
              for (j = 0; j < right.length; j++)
                right[j].gid2 == g2 && (adj = right[j]);
              if (null == adj)
                continue;
            } else if (2 == tab.format)
              var c1 = Typr.U._getGlyphClass(g1, tab.classDef1), c2 = Typr.U._getGlyphClass(g2, tab.classDef2), adj = tab.matrix[c1][c2];
            return adj.val1[2];
          }
        }
    }
    if (font.kern) {
      var ind1 = font.kern.glyph1.indexOf(g1);
      if (-1 != ind1) {
        var ind2 = font.kern.rval[ind1].glyph2.indexOf(g2);
        if (-1 != ind2)
          return font.kern.rval[ind1].vals[ind2];
      }
    }
    return 0;
  }, Typr.U.stringToGlyphs = function(font, str) {
    for (var gls = [], i = 0; i < str.length; i++) {
      var cc = str.codePointAt(i);
      cc > 65535 && i++, gls.push(Typr.U.codeToGlyph(font, cc));
    }
    var gsub = font.GSUB;
    if (null == gsub)
      return gls;
    for (var llist = gsub.lookupList, flist = gsub.featureList, wsep = '\n	" ,.:;!?()  ،', R = "آأؤإاةدذرزوٱٲٳٵٶٷڈډڊڋڌڍڎڏڐڑڒړڔڕږڗژڙۀۃۄۅۆۇۈۉۊۋۍۏےۓەۮۯܐܕܖܗܘܙܞܨܪܬܯݍݙݚݛݫݬݱݳݴݸݹࡀࡆࡇࡉࡔࡧࡩࡪࢪࢫࢬࢮࢱࢲࢹૅેૉ૊૎૏ૐ૑૒૝ૡ૤૯஁ஃ஄அஉ஌எஏ஑னப஫஬", ci = 0; ci < gls.length; ci++) {
      var gl = gls[ci], slft = 0 == ci || -1 != wsep.indexOf(str[ci - 1]), srgt = ci == gls.length - 1 || -1 != wsep.indexOf(str[ci + 1]);
      slft || -1 == R.indexOf(str[ci - 1]) || (slft = true), srgt || -1 == R.indexOf(str[ci]) || (srgt = true), srgt || -1 == "ꡲ્૗".indexOf(str[ci + 1]) || (srgt = true), slft || -1 == "ꡲ્૗".indexOf(str[ci]) || (slft = true);
      var feat = null;
      feat = slft ? srgt ? "isol" : "init" : srgt ? "fina" : "medi";
      for (var fi = 0; fi < flist.length; fi++)
        if (flist[fi].tag == feat)
          for (var ti = 0; ti < flist[fi].tab.length; ti++) {
            1 == (tab = llist[flist[fi].tab[ti]]).ltype && Typr.U._applyType1(gls, ci, tab);
          }
    }
    var cligs = ["rlig", "liga", "mset"];
    for (ci = 0; ci < gls.length; ci++) {
      gl = gls[ci];
      var rlim = Math.min(3, gls.length - ci - 1);
      for (fi = 0; fi < flist.length; fi++) {
        var fl = flist[fi];
        if (-1 != cligs.indexOf(fl.tag)) {
          for (ti = 0; ti < fl.tab.length; ti++)
            for (var tab = llist[fl.tab[ti]], j = 0; j < tab.tabs.length; j++)
              if (null != tab.tabs[j]) {
                var ind = Typr._lctf.coverageIndex(tab.tabs[j].coverage, gl);
                if (-1 != ind) {
                  if (4 == tab.ltype)
                    for (var vals = tab.tabs[j].vals[ind], k = 0; k < vals.length; k++) {
                      var lig = vals[k], rl = lig.chain.length;
                      if (!(rl > rlim)) {
                        for (var good = true, l = 0; l < rl; l++)
                          lig.chain[l] != gls[ci + (1 + l)] && (good = false);
                        if (good) {
                          gls[ci] = lig.nglyph;
                          for (l = 0; l < rl; l++)
                            gls[ci + l + 1] = -1;
                        }
                      }
                    }
                  else if (5 == tab.ltype) {
                    var ltab = tab.tabs[j];
                    if (2 != ltab.fmt)
                      continue;
                    var cind = Typr._lctf.getInterval(ltab.cDef, gl), cls = ltab.cDef[cind + 2], scs = ltab.scset[cls];
                    for (i = 0; i < scs.length; i++) {
                      var sc = scs[i], inp = sc.input;
                      if (!(inp.length > rlim)) {
                        for (good = true, l = 0; l < inp.length; l++) {
                          var cind2 = Typr._lctf.getInterval(ltab.cDef, gls[ci + 1 + l]);
                          if (-1 == cind && ltab.cDef[cind2 + 2] != inp[l]) {
                            good = false;
                            break;
                          }
                        }
                        if (good) {
                          var lrs = sc.substLookupRecords;
                          for (k = 0; k < lrs.length; k += 2)
                            lrs[k], lrs[k + 1];
                        }
                      }
                    }
                  }
                }
              }
        }
      }
    }
    return gls;
  }, Typr.U._applyType1 = function(gls, ci, tab) {
    for (var gl = gls[ci], j = 0; j < tab.tabs.length; j++) {
      var ttab = tab.tabs[j], ind = Typr._lctf.coverageIndex(ttab.coverage, gl);
      -1 != ind && (1 == ttab.fmt ? gls[ci] = gls[ci] + ttab.delta : gls[ci] = ttab.newg[ind]);
    }
  }, Typr.U.glyphsToPath = function(font, gls, clr) {
    for (var tpath = { cmds: [], crds: [] }, x = 0, i = 0; i < gls.length; i++) {
      var gid = gls[i];
      if (-1 != gid) {
        for (var gid2 = i < gls.length - 1 && -1 != gls[i + 1] ? gls[i + 1] : 0, path = Typr.U.glyphToPath(font, gid), j = 0; j < path.crds.length; j += 2)
          tpath.crds.push(path.crds[j] + x), tpath.crds.push(path.crds[j + 1]);
        clr && tpath.cmds.push(clr);
        for (j = 0; j < path.cmds.length; j++)
          tpath.cmds.push(path.cmds[j]);
        clr && tpath.cmds.push("X"), x += font.hmtx.aWidth[gid], i < gls.length - 1 && (x += Typr.U.getPairAdjustment(font, gid, gid2));
      }
    }
    return tpath;
  }, Typr.U.pathToSVG = function(path, prec) {
    null == prec && (prec = 5);
    for (var out = [], co = 0, lmap = { M: 2, L: 2, Q: 4, C: 6 }, i = 0; i < path.cmds.length; i++) {
      var cmd = path.cmds[i], cn = co + (lmap[cmd] ? lmap[cmd] : 0);
      for (out.push(cmd); co < cn; ) {
        var c = path.crds[co++];
        out.push(parseFloat(c.toFixed(prec)) + (co == cn ? "" : " "));
      }
    }
    return out.join("");
  }, Typr.U.pathToContext = function(path, ctx) {
    for (var c = 0, crds = path.crds, j = 0; j < path.cmds.length; j++) {
      var cmd = path.cmds[j];
      "M" == cmd ? (ctx.moveTo(crds[c], crds[c + 1]), c += 2) : "L" == cmd ? (ctx.lineTo(crds[c], crds[c + 1]), c += 2) : "C" == cmd ? (ctx.bezierCurveTo(crds[c], crds[c + 1], crds[c + 2], crds[c + 3], crds[c + 4], crds[c + 5]), c += 6) : "Q" == cmd ? (ctx.quadraticCurveTo(crds[c], crds[c + 1], crds[c + 2], crds[c + 3]), c += 4) : "#" == cmd.charAt(0) ? (ctx.beginPath(), ctx.fillStyle = cmd) : "Z" == cmd ? ctx.closePath() : "X" == cmd && ctx.fill();
    }
  }, Typr.U.P = {}, Typr.U.P.moveTo = function(p, x, y) {
    p.cmds.push("M"), p.crds.push(x, y);
  }, Typr.U.P.lineTo = function(p, x, y) {
    p.cmds.push("L"), p.crds.push(x, y);
  }, Typr.U.P.curveTo = function(p, a, b, c, d, e, f) {
    p.cmds.push("C"), p.crds.push(a, b, c, d, e, f);
  }, Typr.U.P.qcurveTo = function(p, a, b, c, d) {
    p.cmds.push("Q"), p.crds.push(a, b, c, d);
  }, Typr.U.P.closePath = function(p) {
    p.cmds.push("Z");
  }, Typr.U._drawCFF = function(cmds, state, font, p) {
    for (var stack = state.stack, nStems = state.nStems, haveWidth = state.haveWidth, width = state.width, open = state.open, i = 0, x = state.x, y = state.y, c1x = 0, c1y = 0, c2x = 0, c2y = 0, c3x = 0, c3y = 0, c4x = 0, c4y = 0, jpx = 0, jpy = 0, o = { val: 0, size: 0 }; i < cmds.length; ) {
      Typr.CFF.getCharString(cmds, i, o);
      var v = o.val;
      if (i += o.size, "o1" == v || "o18" == v)
        stack.length % 2 != 0 && !haveWidth && (width = stack.shift() + font.Private.nominalWidthX), nStems += stack.length >> 1, stack.length = 0, haveWidth = true;
      else if ("o3" == v || "o23" == v) {
        stack.length % 2 != 0 && !haveWidth && (width = stack.shift() + font.Private.nominalWidthX), nStems += stack.length >> 1, stack.length = 0, haveWidth = true;
      } else if ("o4" == v)
        stack.length > 1 && !haveWidth && (width = stack.shift() + font.Private.nominalWidthX, haveWidth = true), open && Typr.U.P.closePath(p), y += stack.pop(), Typr.U.P.moveTo(p, x, y), open = true;
      else if ("o5" == v)
        for (; stack.length > 0; )
          x += stack.shift(), y += stack.shift(), Typr.U.P.lineTo(p, x, y);
      else if ("o6" == v || "o7" == v)
        for (var count = stack.length, isX = "o6" == v, j = 0; j < count; j++) {
          var sval = stack.shift();
          isX ? x += sval : y += sval, isX = !isX, Typr.U.P.lineTo(p, x, y);
        }
      else if ("o8" == v || "o24" == v) {
        count = stack.length;
        for (var index = 0; index + 6 <= count; )
          c1x = x + stack.shift(), c1y = y + stack.shift(), c2x = c1x + stack.shift(), c2y = c1y + stack.shift(), x = c2x + stack.shift(), y = c2y + stack.shift(), Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y), index += 6;
        "o24" == v && (x += stack.shift(), y += stack.shift(), Typr.U.P.lineTo(p, x, y));
      } else {
        if ("o11" == v)
          break;
        if ("o1234" == v || "o1235" == v || "o1236" == v || "o1237" == v)
          "o1234" == v && (c1y = y, c2x = (c1x = x + stack.shift()) + stack.shift(), jpy = c2y = c1y + stack.shift(), c3y = c2y, c4y = y, x = (c4x = (c3x = (jpx = c2x + stack.shift()) + stack.shift()) + stack.shift()) + stack.shift(), Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, jpx, jpy), Typr.U.P.curveTo(p, c3x, c3y, c4x, c4y, x, y)), "o1235" == v && (c1x = x + stack.shift(), c1y = y + stack.shift(), c2x = c1x + stack.shift(), c2y = c1y + stack.shift(), jpx = c2x + stack.shift(), jpy = c2y + stack.shift(), c3x = jpx + stack.shift(), c3y = jpy + stack.shift(), c4x = c3x + stack.shift(), c4y = c3y + stack.shift(), x = c4x + stack.shift(), y = c4y + stack.shift(), stack.shift(), Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, jpx, jpy), Typr.U.P.curveTo(p, c3x, c3y, c4x, c4y, x, y)), "o1236" == v && (c1x = x + stack.shift(), c1y = y + stack.shift(), c2x = c1x + stack.shift(), jpy = c2y = c1y + stack.shift(), c3y = c2y, c4x = (c3x = (jpx = c2x + stack.shift()) + stack.shift()) + stack.shift(), c4y = c3y + stack.shift(), x = c4x + stack.shift(), Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, jpx, jpy), Typr.U.P.curveTo(p, c3x, c3y, c4x, c4y, x, y)), "o1237" == v && (c1x = x + stack.shift(), c1y = y + stack.shift(), c2x = c1x + stack.shift(), c2y = c1y + stack.shift(), jpx = c2x + stack.shift(), jpy = c2y + stack.shift(), c3x = jpx + stack.shift(), c3y = jpy + stack.shift(), c4x = c3x + stack.shift(), c4y = c3y + stack.shift(), Math.abs(c4x - x) > Math.abs(c4y - y) ? x = c4x + stack.shift() : y = c4y + stack.shift(), Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, jpx, jpy), Typr.U.P.curveTo(p, c3x, c3y, c4x, c4y, x, y));
        else if ("o14" == v) {
          if (stack.length > 0 && !haveWidth && (width = stack.shift() + font.nominalWidthX, haveWidth = true), 4 == stack.length) {
            var adx = stack.shift(), ady = stack.shift(), bchar = stack.shift(), achar = stack.shift(), bind = Typr.CFF.glyphBySE(font, bchar), aind = Typr.CFF.glyphBySE(font, achar);
            Typr.U._drawCFF(font.CharStrings[bind], state, font, p), state.x = adx, state.y = ady, Typr.U._drawCFF(font.CharStrings[aind], state, font, p);
          }
          open && (Typr.U.P.closePath(p), open = false);
        } else if ("o19" == v || "o20" == v) {
          stack.length % 2 != 0 && !haveWidth && (width = stack.shift() + font.Private.nominalWidthX), nStems += stack.length >> 1, stack.length = 0, haveWidth = true, i += nStems + 7 >> 3;
        } else if ("o21" == v)
          stack.length > 2 && !haveWidth && (width = stack.shift() + font.Private.nominalWidthX, haveWidth = true), y += stack.pop(), x += stack.pop(), open && Typr.U.P.closePath(p), Typr.U.P.moveTo(p, x, y), open = true;
        else if ("o22" == v)
          stack.length > 1 && !haveWidth && (width = stack.shift() + font.Private.nominalWidthX, haveWidth = true), x += stack.pop(), open && Typr.U.P.closePath(p), Typr.U.P.moveTo(p, x, y), open = true;
        else if ("o25" == v) {
          for (; stack.length > 6; )
            x += stack.shift(), y += stack.shift(), Typr.U.P.lineTo(p, x, y);
          c1x = x + stack.shift(), c1y = y + stack.shift(), c2x = c1x + stack.shift(), c2y = c1y + stack.shift(), x = c2x + stack.shift(), y = c2y + stack.shift(), Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
        } else if ("o26" == v)
          for (stack.length % 2 && (x += stack.shift()); stack.length > 0; )
            c1x = x, c1y = y + stack.shift(), x = c2x = c1x + stack.shift(), y = (c2y = c1y + stack.shift()) + stack.shift(), Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
        else if ("o27" == v)
          for (stack.length % 2 && (y += stack.shift()); stack.length > 0; )
            c1y = y, c2x = (c1x = x + stack.shift()) + stack.shift(), c2y = c1y + stack.shift(), x = c2x + stack.shift(), y = c2y, Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
        else if ("o10" == v || "o29" == v) {
          var obj = "o10" == v ? font.Private : font;
          if (0 == stack.length)
            console.log("error: empty stack");
          else {
            var ind = stack.pop(), subr = obj.Subrs[ind + obj.Bias];
            state.x = x, state.y = y, state.nStems = nStems, state.haveWidth = haveWidth, state.width = width, state.open = open, Typr.U._drawCFF(subr, state, font, p), x = state.x, y = state.y, nStems = state.nStems, haveWidth = state.haveWidth, width = state.width, open = state.open;
          }
        } else if ("o30" == v || "o31" == v) {
          var count1 = stack.length, alternate = (index = 0, "o31" == v);
          for (index += count1 - (count = -3 & count1); index < count; )
            alternate ? (c1y = y, c2x = (c1x = x + stack.shift()) + stack.shift(), y = (c2y = c1y + stack.shift()) + stack.shift(), count - index == 5 ? (x = c2x + stack.shift(), index++) : x = c2x, alternate = false) : (c1x = x, c1y = y + stack.shift(), c2x = c1x + stack.shift(), c2y = c1y + stack.shift(), x = c2x + stack.shift(), count - index == 5 ? (y = c2y + stack.shift(), index++) : y = c2y, alternate = true), Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y), index += 4;
        } else {
          if ("o" == (v + "").charAt(0))
            throw console.log("Unknown operation: " + v, cmds), v;
          stack.push(v);
        }
      }
    }
    state.x = x, state.y = y, state.nStems = nStems, state.haveWidth = haveWidth, state.width = width, state.open = open;
  };
  function resolveChoiceIndices(answer, options, multiple) {
    const norm = (value) => String(value).replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, '').trim();
    const cleanOptions = options.map(norm);
    const indices = [];
    for (const value of (Array.isArray(answer) ? answer : [answer])) {
      const text = norm(value);
      const exact = cleanOptions.indexOf(text);
      if (exact >= 0) { indices.push(exact); continue; }
      const letters = text.replace(/^答案[：:]/, '').toUpperCase();
      if (!/^[A-Z](?:[,，、;；#\s]*[A-Z])*$/.test(letters)) return [];
      for (const letter of letters.match(/[A-Z]/g)) {
        const index = letter.charCodeAt(0) - 65;
        if (index >= options.length) return [];
        indices.push(index);
      }
    }
    const unique = [...new Set(indices)];
    return unique.length && (multiple || unique.length === 1) ? unique : [];
  }

  function fillChoiceOnce(root, answer, question) {
    const desired = resolveChoiceIndices(answer, question.options, question.type === '1');
    if (!desired.length) return false;
    const rows = Array.from(root.querySelector('ul')?.querySelectorAll('li') || []);
    if (rows.length !== question.options.length) return false;
    const selected = (row) => !!row.querySelector('input:checked, .check_answer, .check_answer_dx, [aria-checked="true"]');
    for (let index = 0; index < rows.length; index++) {
      const row = rows[index];
      const wanted = desired.includes(index);
      if (selected(row) === wanted) continue;
      // A single click bubbles through the page handler. Do not click the
      // input, its parent and its grandparent in succession (checkbox toggles).
      const target = row.querySelector('.num_option_dx, .num_option, .check_answer_dx, .check_answer')
        || row.querySelector('input[type="checkbox"], input[type="radio"]')
        || row.querySelector('.answerBg') || row;
      if (question.type === '0' && !wanted) continue;
      target.click();
    }
    return rows.every((row, index) => selected(row) === desired.includes(index));
  }

  function judgeValue(value) {
    const text = String(value).trim().toLowerCase().replace(/[。.!！]$/, '');
    if (['true','正确','对','是','√','✓','t','1'].includes(text)) return true;
    if (['false','错误','错','否','×','✗','f','0'].includes(text)) return false;
    return null;
  }

  function fillJudgeOnce(root, answer) {
    const values = Array.isArray(answer) ? answer : [answer];
    if (values.length !== 1) return false;
    const desired = judgeValue(values[0]);
    if (desired === null) return false;
    const rows = Array.from(root.querySelector('ul')?.querySelectorAll('li') || []);
    const options = rows.map(row => {
      const input = row.querySelector('input[type=radio], input[type=checkbox]');
      const marker = row.querySelector('[data="true"], [data="false"]');
      const text = row.querySelector('.after, .answer_p');
      const semantic = judgeValue(marker?.getAttribute('data')) ?? judgeValue(input?.value)
        ?? judgeValue(text?.textContent || row.textContent.replace(/^\s*[A-Z][.、．]?\s*/, ''));
      return {row, input, marker, semantic};
    });
    const candidates = options.filter(x => x.semantic === desired);
    if (candidates.length !== 1 || options.length !== 2 || options.some(x=>x.semantic === null)) return false;
    const selected = row => !!row.querySelector('input:checked, .check_answer, .check_answer_dx, [aria-checked="true"]');
    const target = candidates[0];
    if (!selected(target.row)) {
      (target.marker || target.input || target.row.querySelector('.num_option, .answerBg') || target.row).click();
    }
    return options.every(x => selected(x.row) === (x.semantic === desired));
  }

  function readExam(root) {
    const title = root?.querySelector('.mark_name');
    if (!title) throw new Error('未找到考试题干');
    const name = (root.querySelector('.type_tit')?.textContent || title.textContent)
      .match(/单选题|多选题|判断题|填空题|简答题|名词解释|论述题|计算题/)?.[0];
    const type = questionType[name] || root.querySelector('input[name^="type"]')?.value;
    const stem = title.cloneNode(true);
    const label = stem.querySelector('.colorShallow');
    if (label) {
      const prefix = label.previousSibling;
      if (prefix?.nodeType === 3 && /^\s*\d+[.、．]\s*$/.test(prefix.textContent)) prefix.remove();
      label.remove();
    }
    const question = cl(removeHtml(stem.innerHTML));
    if (!type || !question) throw new Error('考试题型或题干无法识别');
    const rows = Array.from(root.querySelectorAll('.stem_answer > .answerBg'));
    if (!rows.length) rows.push(...root.querySelectorAll('.answerBg'));
    if (!rows.length) rows.push(...root.querySelectorAll('ul li'));
    const options = rows.map(row => {
      const text = removeHtml(row.querySelector('.answer_p, .after')?.innerHTML);
      if (type !== '3') return text;
      const marker = row.querySelector('span[data]')?.getAttribute('data');
      const value = judgeValue(marker);
      if (value === null) return text;
      if (text && judgeValue(text) !== value) throw new Error('判断题选项标记与文字不一致');
      return value ? '对' : '错';
    });
    if (['0','1','3'].includes(type)) {
      if (rows.length < 2 || (type === '3' && rows.length !== 2))
        throw new Error('考试选项数量异常，已停止填写');
      if (options.some(x => !x) || new Set(options).size !== rows.length)
        throw new Error('考试选项缺失或重复，无法唯一匹配');
    }
    return { rows, data: { question, options, type, workType: 'ks' } };
  }

  function examSelected(row) {
    const selector = '.check_answer, .check_answer_dx, [aria-checked="true"], input:checked';
    return row.matches(selector) || !!row.querySelector(selector);
  }

  async function fillExamChoices(rows, data, answer, current) {
    // The backend labels options in display order. The page's data keys can be shuffled.
    let wanted;
    if (data.type === '3') {
      const truth = answer.length === 1 ? judgeValue(answer[0]) : null;
      const values = data.options.map(judgeValue);
      if (truth === null || !values.includes(true) || !values.includes(false))
        throw new Error('判断题答案或选项无法识别');
      wanted = [values.indexOf(truth)];
    } else {
      // The strict server already converted letters to the original option strings.
      // Stripping tags here would make distinct image or formula options identical.
      wanted = [...new Set(answer.map(value => data.options.indexOf(value)))];
      if (!wanted.length || wanted.includes(-1) || (data.type === '0' && wanted.length !== 1))
        throw new Error('答案与考试选项不匹配');
    }
    const matches = () => rows.every((row, i) => examSelected(row) === wanted.includes(i));
    for (const [i, row] of rows.entries()) {
      if (!current()) throw new Error('题目已变化，已停止填写');
      if (examSelected(row) === wanted.includes(i) || (data.type !== '1' && !wanted.includes(i))) continue;
      const target = row.querySelector('.addChoice, .addMultipleChoice, .num_option, .num_option_dx, .check_answer, .check_answer_dx, span[data]')
        || row.querySelector('input[type=radio], input[type=checkbox]') || row;
      target.click();
    }
    // Wait for asynchronous class changes without toggling any option twice.
    for (let i = 0; i < 20 && current() && !matches(); i++) await sleep(0.05);
    if (!current() || !matches()) throw new Error('未确认选中状态，请手动检查');
    return matches;
  }

  let quizFontTablePromise = null;
  function parseQuizFontTable(raw) {
    if (typeof raw !== 'string' || !raw.trim()) throw new Error('字体字典为空');
    let table;
    try { table = JSON.parse(raw); } catch (_) { throw new Error('字体字典不是有效 JSON'); }
    if (!table || Array.isArray(table) || typeof table !== 'object') {
      throw new Error('字体字典格式不正确');
    }
    // Upstream table.json also contains author/namespace/license/version metadata.
    // Like uXueScript mapper.rs, select numeric mappings instead of rejecting metadata.
    const mappings = Object.fromEntries(Object.entries(table).filter(([key, value]) =>
      /^[0-9a-f]{8}$/i.test(key) && Number.isInteger(value) && value >= 0 && value <= 65535));
    if (!Object.keys(mappings).length) throw new Error('字体字典格式不正确：未找到有效字形映射');
    return mappings;
  }
  function loadQuizFontTable() {
    if (quizFontTablePromise) return quizFontTablePromise;
    quizFontTablePromise = (async () => {
      try { return parseQuizFontTable(_GM_getResourceText('ttf')); } catch (_) {}
      // Compatible 8-character glyph hashes, also used by uXueScript's quiz decoder.
      const urls = [
        'https://raw.githubusercontent.com/unraous/uxuescript/master/src-tauri/src/core/quiz/table.json',
        'https://www.forestpolice.org/ttf/2.0/table.json',
      ];
      const errors = [];
      for (const url of urls) {
        try {
          return await new Promise((resolve, reject) => GM_xmlhttpRequest({
            method: 'GET', url, timeout: 15000,
            onload: response => {
              if (response.status !== 200) return reject(new Error(`HTTP ${response.status}`));
              try { resolve(parseQuizFontTable(response.responseText)); } catch (error) { reject(error); }
            },
            onerror: () => reject(new Error('连接失败')),
            ontimeout: () => reject(new Error('连接超时')),
          }));
        } catch (error) { errors.push(error.message); }
      }
      throw new Error(`字体解码字典加载失败（${errors.join('；')}），尚未向答题后端发送请求；请检查脚本联网权限后刷新重试`);
    })().catch(error => { quizFontTablePromise = null; throw error; });
    return quizFontTablePromise;
  }

  const mediaFocusGuards = new WeakMap();
  function preserveMediaFocus(iframeWindow, onVisibility) {
    const releases = [];
    const seen = new Set();
    for (let win = iframeWindow; win && !seen.has(win);) {
      seen.add(win);
      let doc;
      try { doc = win.document; } catch (_) { break; }
      let guard = mediaFocusGuards.get(doc);
      if (!guard) {
        const frameWindow = win;
        const restores = [];
        const replace = (target, key, descriptor) => {
          try {
            const original = Object.getOwnPropertyDescriptor(target, key);
            Object.defineProperty(target, key, { ...descriptor, configurable: true });
            restores.push(() => {
              const current = Object.getOwnPropertyDescriptor(target, key);
              if (!current || (descriptor.get ? current.get !== descriptor.get : current.value !== descriptor.value)) return;
              if (original) Object.defineProperty(target, key, original);
              else delete target[key];
            });
          } catch (_) { /* Some browser properties cannot be overridden. */ }
        };
        const events = ['blur', 'focusout', 'visibilitychange', 'webkitvisibilitychange', 'mouseleave', 'mouseout'];
        const visibilityListeners = new Set();
        const stop = event => {
          if (event.type.includes('visibility')) {
            visibilityListeners.forEach(notify => Promise.resolve().then(notify));
          }
          // Preserve focus changes between form controls and normal hover interactions.
          if (!event.type.includes('visibility')) {
            if (![frameWindow, doc, doc.documentElement, doc.body].includes(event.target)) return;
            if (event.relatedTarget) return;
          }
          event.stopImmediatePropagation();
          event.stopPropagation();
        };
        for (const target of [win, doc]) {
          for (const type of events) {
            target.addEventListener(type, stop, { capture: true });
            restores.push(() => target.removeEventListener(type, stop, { capture: true }));
          }
        }
        replace(doc, 'hidden', { get: () => false });
        replace(doc, 'webkitHidden', { get: () => false });
        replace(doc, 'visibilityState', { get: () => 'visible' });
        replace(doc, 'webkitVisibilityState', { get: () => 'visible' });
        replace(doc, 'hasFocus', { value: () => true, writable: true });
        // Capture listeners also stop later listeners; keep EventTarget and pagehide intact.
        guard = { users: 0, visibilityListeners, restore() {
          for (const restore of restores.reverse()) {
            try { restore(); } catch (_) {}
          }
          mediaFocusGuards.delete(doc);
        } };
        mediaFocusGuards.set(doc, guard);
      }
      guard.users++;
      if (onVisibility) {
        guard.visibilityListeners.add(onVisibility);
        releases.push(() => guard.visibilityListeners.delete(onVisibility));
      }
      releases.push(() => { if (--guard.users === 0) guard.restore(); });
      try { win = win.parent; } catch (_) { break; }
    }
    let released = false;
    const release = event => {
      if (released || (onVisibility && event?.persisted)) return;
      released = true;
      iframeWindow.removeEventListener('pagehide', release);
      releases.reverse().forEach(fn => fn());
    };
    iframeWindow.addEventListener('pagehide', release);
    return release;
  }

  function createVideoQuizController(iframeWindow, store) {
    const doc = iframeWindow.document;
    let current = null, disposed = false;
    const visible = element => {
      if (!element?.isConnected || !element.getClientRects().length) return false;
      for (let node = element; node; node = node.parentElement) {
        const style = iframeWindow.getComputedStyle(node);
        if (style.display === 'none' || ['hidden', 'collapse'].includes(style.visibility)) return false;
      }
      return true;
    };
    const read = quiz => Array.from(quiz.querySelectorAll('.tkItem')).filter(visible).map(dom => {
      const typeName = (dom.querySelector('.tkTopic_title') || quiz.querySelector('.tkTopic_title'))?.textContent.trim();
      return {
        question: dom.querySelector('.tkItem_title')?.textContent.trim() || '',
        options: Array.from(dom.querySelectorAll('.ans-videoquiz-opt')).map(row => row.textContent.replace(/^\s*[A-Z][、.．]\s*/, '').trim()),
        type: questionType[typeName], dom,
      };
    });
    const signature = questions => JSON.stringify(questions.map(({ question, options, type }) => ({ question, options, type })));
    const active = state => !disposed && current === state && iframeWindow.document === doc
      && (!iframeWindow.frameElement || iframeWindow.frameElement.isConnected)
      && visible(state.quiz) && signature(read(state.quiz)) === state.signature
      && read(state.quiz).every((item, i) => item.dom === state.questions[i]?.dom);
    const status = (state, text) => { state.status = text; if (active(state)) store.task.status = text; };
    const selectedIndices = question => Array.from(question.dom.querySelectorAll('.ans-videoquiz-opt'))
      .flatMap((row, i) => row.querySelector('input:checked') ? [i] : []);
    const matches = (question, desired) => {
      const selected = selectedIndices(question);
      return desired?.length > 0 && selected.length === desired.length && selected.every(i => desired.includes(i));
    };
    const incompleteReason = state => {
      if (!state.questions.length) return '未识别到可见题目';
      // Newer players omit the total; only enforce a count when it is present.
      const expected = state.quiz.textContent.match(/共\s*(\d+)\s*题/)?.[1];
      if (expected !== undefined && Number(expected) !== state.questions.length) {
        return `页面标注 ${expected} 题，实际识别 ${state.questions.length} 题`;
      }
      for (const [index, question] of state.questions.entries()) {
        const prefix = `第 ${index + 1} 题`;
        if (!question.question) return `${prefix}题干为空`;
        if (!['0', '1', '3'].includes(question.type)) return `${prefix}题型未识别或暂不支持`;
        if (question.options.length < 2) return `${prefix}选项不足`;
        if (!question.options.every(Boolean)) return `${prefix}选项内容为空`;
        if (question.type === '3' && question.options.length !== 2) return `${prefix}判断题应有 2 个选项`;
      }
      return '';
    };
    const complete = state => !incompleteReason(state);
    const process = async state => {
      state.busy = true;
      state.attempted = true;
      try {
        for (let i = 0; i < state.questions.length; i++) {
          await sleep(getConfig().answerInterval);
          if (!active(state) || !getConfig().autoAnswer || !visible(state.quiz.querySelector('#videoquiz-submit'))) return;
          const question = state.questions[i], entry = store.task.work.questionList[i];
          store.task.work.inx = i;
          try {
            if (state.questions.length !== 1 || !['0', '3'].includes(question.type)) {
              throw new Error('直接逐项尝试仅支持单道单选题或判断题');
            }
            const normalized = question.options.map(option => option.replace(/\s+/g, ''));
            if (new Set(normalized).size !== normalized.length) throw new Error('选项文字重复，请手动检查');
            const desired = [0];
            entry.answer = [...question.options.map((text, index) => `${String.fromCharCode(65 + index)}、${text}`), '', `逐项尝试起点：${question.options[0]}`].join('\n');
            const rows = Array.from(question.dom.querySelectorAll('.ans-videoquiz-opt'));
            const inputs = rows.map(row => row.querySelector('input[type="radio"], input[type="checkbox"]'));
            if (inputs.some(input => !input || input.disabled) || inputs.some(input => input.type !== (question.type === '1' ? 'checkbox' : 'radio'))) {
              throw new Error('选项控件不完整或不可填写');
            }
            // 保留用户在等待期间手动选择的答案。
            if (selectedIndices(question).length && !matches(question, desired)) throw new Error('已有不同选择，保留并等待手动检查');
            inputs.forEach((input, index) => { if (desired.includes(index) && !input.checked) input.click(); });
            if (!matches(question, desired)) throw new Error('填写后的选中状态校验失败');
            state.desired[i] = desired;
            entry.status = 'primary';
            entry.answer += '\n已填写，等待检查或提交。';
          } catch (error) {
            if (!active(state)) return;
            entry.status = 'danger';
            state.errors[i] = error.message;
            entry.answer = `${entry.answer || ''}\n处理失败：${error.message}`;
            store.log(`视频弹题第 ${i + 1} 题：${error.message}`, 'error');
          }
        }
      } finally {
        state.busy = false;
        if (active(state)) status(state, `已填写 ${state.desired.filter(Boolean).length}/${state.questions.length} 道视频弹题，等待检查`);
      }
    };
    const feedbackObserver = typeof iframeWindow.MutationObserver === 'function' ? new iframeWindow.MutationObserver(records => {
      if (!current) return;
      const messages = ['#spanNot', '#spanNotBack', '#spanNotBackPoint', '#videoquiz-submitting'].map(selector => current.quiz.querySelector(selector)).filter(Boolean);
      if (records.some(record => messages.some(message => (record.target === message || message.contains(record.target))
        && (record.type !== 'attributes' || record.oldValue !== record.target.getAttribute(record.attributeName))))) {
        current.feedbackVersion++;
      }
    }) : null;
    if (feedbackObserver) feedbackObserver.observe(doc, { subtree: true, childList: true, characterData: true, attributes: true, attributeOldValue: true, attributeFilter: ['style', 'class', 'hidden'] });
    return {
      cancel() { disposed = true; current = null; feedbackObserver?.disconnect(); },
      isOpen() { return !disposed && Array.from(doc.querySelectorAll('.ans-videoquiz')).some(visible); },
      sync() {
        if (disposed) return false;
        const quiz = Array.from(doc.querySelectorAll('.ans-videoquiz')).find(visible);
        if (!quiz) {
          if (current) {
            current = null;
            store.task.work = { questionList: [], inx: 0 };
            store.count = 0;
            store.task.name = '视频';
            store.log('视频弹题已关闭', 'info');
          }
          return false;
        }
        const questions = read(quiz), key = signature(questions);
        if (!current || current.quiz !== quiz || current.signature !== key || questions.some((q, i) => q.dom !== current.questions[i]?.dom)) {
          current = { quiz, questions, signature: key, desired: [], errors: [], attempted: false, busy: false, submitted: false, tried: new Set(), retryCount: 0, wrongSeen: false, feedbackVersion: 0, consumedFeedback: -1, continued: false, since: Date.now(), status: '视频弹题加载中' };
          store.task.name = '视频弹题';
          store.count = questions.length;
          store.task.work = { inx: 0, questionList: questions.map(q => ({ ...q, status: 'info', answer: q.options.map((text, i) => `${String.fromCharCode(65 + i)}、${text}`).join('\n') + '\n等待处理视频弹题。' })) };
          store.log(`识别到 ${questions.length} 道视频弹题`, 'info');
        }
        const state = current, config = getConfig();
        const submit = quiz.querySelector('#videoquiz-submit'), next = quiz.querySelector('#videoquiz-continue');
        if (!config.autoAnswer) { status(state, '自动答题已关闭，等待手动作答'); return true; }
        // A zero score alone is not feedback: it is also shown before submission.
        // Only the visible retry message confirms that the previous choice failed.
        const wrong = ['#spanNot', '#spanNotBack', '#spanNotBackPoint'].some(selector => {
          const message = quiz.querySelector(selector);
          return visible(message) && /再接再厉|回答错误|回答不正确|答错/.test(message.textContent);
        });
        if (wrong && !state.wrongSeen) state.feedbackVersion++;
        state.wrongSeen = wrong;
        const correctMessage = quiz.querySelector('#spanHas');
        // Newer players signal success with a message instead of #rightNum.
        const passed = state.questions.length > 0 && (
          Number(quiz.querySelector('#rightNum')?.textContent.trim()) === state.questions.length
          || (visible(correctMessage) && /回答正确/.test(correctMessage.textContent) && visible(next) && !visible(submit))
        );
        if (passed) {
          if (config.autoSubmit && visible(next) && !visible(submit) && !state.continued) {
            state.continued = true;
            status(state, '视频弹题已通过，继续学习');
            next.click();
          }
          return true;
        }
        const submitting = visible(quiz.querySelector('#videoquiz-submitting'));
        if (state.processingSeen && !submitting) state.feedbackVersion++;
        state.processingSeen = submitting;
        if (!passed && wrong && state.feedbackVersion > state.consumedFeedback && !state.busy
          && !state.retryPending
          && complete(state) && state.questions.length === 1 && ['0', '3'].includes(state.questions[0].type)
          && visible(submit) && !visible(quiz.querySelector('#videoquiz-submitting'))
          && submit.getAttribute('aria-disabled') !== 'true' && !submit.hasAttribute('disabled')) {
          const question = state.questions[0], previous = state.desired[0];
          if (previous?.length === 1 && matches(question, previous)) {
            state.tried.add(previous[0]);
            const alternative = question.options.findIndex((_, index) => !state.tried.has(index));
            if (alternative < 0) {
              status(state, '所有选项均已尝试，仍未通过，请手动检查题目');
              return true;
            }
            const rows = Array.from(question.dom.querySelectorAll('.ans-videoquiz-opt'));
            const input = rows[alternative]?.querySelector('input[type="radio"]');
            if (input && !input.disabled) {
              state.consumedFeedback = state.feedbackVersion;
              input.click();
              const entry = store.task.work.questionList[0];
              if (!matches(question, [alternative])) {
                entry.status = 'danger';
                status(state, '选项切换校验失败，请手动处理');
                return true;
              }
              state.desired[0] = [alternative];
              state.retryCount++;
              entry.answer += `\n页面提示答错，已改选：${question.options[alternative]}（第 ${state.retryCount} 次重试）。`;
              entry.status = 'warning';
              store.log(`弹题答错，尝试选项 ${String.fromCharCode(65 + alternative)}：${question.options[alternative]}`, 'warning');
              state.submitted = false;
              state.retryPending = true;
              state.readyAt = Date.now() + Math.max(0, Number(config.answerInterval) || 0) * 1000;
              status(state, config.autoSubmit ? '已切换下一选项，等待选中状态稳定后提交' : '已切换下一选项，等待手动提交');
              return true;
            }
          }
        }
        if (state.submitted) {
          if (!state.continued) status(state, state.retryCount ? '已提交下一选项，等待新的判题结果' : '已提交视频弹题，等待判题结果');
          return true;
        }
        if (!visible(submit)) { status(state, '等待播放器弹题操作，请检查提交结果'); return true; }
        const readError = incompleteReason(state);
        if (readError) {
          const message = `题目或选项未完整识别（${readError}），等待手动处理`;
          status(state, message);
          if (state.readError !== readError) { state.readError = readError; store.log(message, 'warning'); }
          return true;
        }
        state.readError = '';
        if (!state.attempted && Date.now() - state.since >= 1000) void process(state);
        if (state.busy) { store.task.status = state.status; return true; }
        if (state.attempted) {
          const filled = state.questions.every((q, i) => matches(q, state.desired[i]));
          if (!filled) status(state, state.errors.filter(Boolean).length ? `答题失败：${state.errors.filter(Boolean)[0]}` : '部分题目未填写或选择已变更，已阻止自动提交');
          else if (!config.autoSubmit) status(state, '视频弹题已填写，等待手动检查提交');
          else if (submitting || Date.now() < (state.readyAt || 0)) status(state, '等待选项稳定或上次提交完成');
          else if (submit.getAttribute('aria-disabled') !== 'true' && !submit.hasAttribute('disabled')) {
            state.submitted = true;
            state.retryPending = false;
            state.consumedFeedback = state.feedbackVersion;
            status(state, '正在提交视频弹题');
            store.log('视频弹题填写校验通过，提交一次', 'info');
            submit.click();
          }
        }
        return true;
      },
    };
  }

  function normalizeLocalConfig(raw, defaults) {
    if (typeof raw === 'string') { try { raw = JSON.parse(raw); } catch (_) { raw = {}; } }
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) raw = {};
    const config = JSON.parse(JSON.stringify(defaults));
    for (const key of Object.keys(config)) {
      if (raw[key] === undefined || raw[key] === null) continue;
      if (typeof config[key] === 'boolean') {
        if ([true, false, 'true', 'false'].includes(raw[key])) config[key] = raw[key] === true || raw[key] === 'true';
      } else if (typeof config[key] === 'number') {
        if (raw[key] !== '' && Number.isFinite(Number(raw[key]))) config[key] = Number(raw[key]);
      } else config[key] = JSON.parse(JSON.stringify(raw[key]));
    }
    if (!Number.isInteger(config.answerConcurrency) || config.answerConcurrency < 1 || config.answerConcurrency > 8) config.answerConcurrency = 3;
    config.videoSpeed = normalizeVideoSpeed(config.videoSpeed);
    return config;
  }

  function normalizeVideoSpeed(value) {
    const rate = Number(value);
    return Number.isFinite(rate) && rate >= 0.25 && rate <= 16 ? rate : 1;
  }

  function mountLocalSettings(doc, read, save) {
    const existing = doc.getElementById('quizfix-settings');
    if (existing) return existing;
    const host = doc.createElement('div');
    host.id = 'quizfix-settings';
    host.style.cssText = 'position:fixed;inset:0;z-index:2147483647;pointer-events:auto';
    const shadow = host.attachShadow({mode: 'open'});
    shadow.innerHTML = `<style>
      :host {font:15px/1.5 system-ui,sans-serif;color:#22324a}
      .backdrop{position:absolute;inset:0;background:#15243b66;display:grid;place-items:center}
      form{background:white;padding:24px;border-radius:14px;width:min(490px,85vw);max-height:85vh;overflow:auto;box-shadow:0 12px 50px #15243b44}
      h2{font-size:20px;margin:0 0 12px} p{font-size:13px;color:#58677c}
      label{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:13px 0}
      input{font:inherit;border:1px solid #b8c5d6;border-radius:6px;padding:7px;min-width:0;box-sizing:border-box}
      input[type=checkbox]{width:21px;height:21px;accent-color:#2684ff}
      input[type=number]{width:110px} input[type=url],input[type=password]{width:280px;max-width:65%}
      footer{display:flex;gap:10px;justify-content:flex-end;margin-top:18px}
      button{font:inherit;cursor:pointer;border:1px solid #b8c5d6;padding:8px 16px;background:white;border-radius:7px}
      button[type=submit]{background:#2684ff;color:white;border-color:#2684ff}
      output{display:block;color:#176141;margin-top:12px} output.error{color:#bb2525}
    </style><div class="backdrop"><form><h2>超星学习通AI助手 · 本地后端与任务配置</h2><p>模型、模型服务密钥在本地后端配置。视频倍速保存后立即生效；其他任务配置保存后刷新课程页面。</p><section></section><output aria-live="polite"></output><footer><button type="button" data-action="cancel">关闭</button><button type="submit">保存</button></footer></form></div>`;
    const form = shadow.querySelector('form');
    const current = read();
    const fields = [
      ['backendUrl','后端接口','url'],
      ['interval','切换间隔（秒）','number'], ['answerInterval','考试和视频弹题间隔（秒）','number'],
      ['allQuestionsAtOnce','章节测验和作业一题一路（同页全部同时请求）','checkbox'],
      ['answerConcurrency','关闭一题一路时的并发数（1–8）','number'],
      ['videoMax','MAX 动态倍速（确认通过即切换）','checkbox'],
      ['videoSpeed','固定倍速（0.25–16）','number'],
      ['autoAnswer','自动答题','checkbox'], ['autoVideo','自动视频/音频','checkbox'],
      ['autoJump','自动切换章节','checkbox'], ['autoSubmit','完整填写后自动提交','checkbox'],
      ['autoExam','作业/考试自动切题','checkbox']
    ];
    for (const [key, label, type] of fields) {
      const row = doc.createElement('label');
      const caption = doc.createElement('span'); caption.textContent = label;
      const input = doc.createElement('input'); input.name = key; input.type = type;
      if (type === 'checkbox') input.checked = current[key];
      else input.value = current[key] ?? '';
      if (type === 'number') { input.min = key === 'interval' || key === 'answerInterval' ? '0' : '1'; input.step = '1'; input.required = true; }
      if (key === 'videoSpeed') { input.min = '0.25'; input.max = '16'; input.step = '0.05'; }
      if (key === 'answerConcurrency') input.max = '8';
      if (type === 'url') input.required = true;
      row.append(caption, input); shadow.querySelector('section').append(row);
    }
    const maxSwitch = shadow.querySelector('input[name="videoMax"]');
    const fixedSpeed = shadow.querySelector('input[name="videoSpeed"]');
    const syncSpeedMode = () => {
      fixedSpeed.disabled = maxSwitch.checked;
      if (maxSwitch.checked) fixedSpeed.value = current.videoSpeed;
    };
    maxSwitch.onchange = syncSpeedMode;
    syncSpeedMode();
    shadow.querySelector('[data-action=cancel]').onclick = () => host.remove();
    form.onsubmit = async (event) => {
      event.preventDefault();
      const output = shadow.querySelector('output');
      const next = {...read()};
      try {
        for (const [key, , type] of fields) {
          const input = form.elements.namedItem(key);
          next[key] = type === 'checkbox' ? input.checked : type === 'number' ? Number(input.value) : input.value.trim();
          if (key === 'answerConcurrency' && (!Number.isInteger(next[key]) || next[key] < 1 || next[key] > 8)) throw new Error('并发数必须为 1 到 8 的整数');
          if (key === 'videoSpeed' && (!Number.isFinite(next[key]) || next[key] < 0.25 || next[key] > 16)) throw new Error('视频倍速必须在 0.25 到 16 之间');
          if (key === 'interval' || key === 'answerInterval') {
            const min = Number(input.min);
            if (input.value === '' || !Number.isInteger(next[key]) || next[key] < min) throw new Error(`间隔必须为大于等于 ${min} 的整数`);
          }
        }
        if (!['http:', 'https:'].includes(new URL(next.backendUrl).protocol)) throw new Error('后端地址必须使用 http 或 https');
        await save(next);
        output.className = ''; output.textContent = '已保存，视频倍速立即生效。其他任务配置请刷新课程页面。';
      } catch (error) { output.className = 'error'; output.textContent = `保存失败：${error.message}`; }
    };
    doc.body.append(host);
    shadow.querySelector('input').focus();
    return host;
  }

  function bindTaskButton(button, win) {
    let drag, moved = false;
    const place = (x, y) => {
      const { width, height } = button.getBoundingClientRect();
      button.style.left = Math.max(0, Math.min(x, win.innerWidth - width)) + 'px';
      button.style.top = Math.max(0, Math.min(y, win.innerHeight - height)) + 'px';
      button.style.bottom = 'auto';
    };
    const clamp = () => {
      const { left, top } = button.getBoundingClientRect();
      if (button.style.top) place(left, top);
    };
    const down = e => {
      if (e.button !== 0 || drag) return;
      moved = false;
      const { left, top } = button.getBoundingClientRect();
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, left, top };
      button.setPointerCapture(e.pointerId);
    };
    const move = e => {
      if (!drag || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!moved && Math.hypot(dx, dy) < 5) return;
      moved = true;
      button.style.cursor = 'grabbing';
      place(drag.left + dx, drag.top + dy);
    };
    const end = e => {
      if (drag?.id !== e.pointerId) return;
      drag = null;
      button.style.cursor = '';
    };
    const click = e => {
      if (moved && e.detail !== 0) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
      moved = false;
    };
    const events = { pointerdown: down, pointermove: move, pointerup: end, pointercancel: end, lostpointercapture: end, click };
    for (const [name, fn] of Object.entries(events)) button.addEventListener(name, fn, true);
    win.addEventListener('resize', clamp);
    const observer = new win.ResizeObserver(clamp);
    observer.observe(button);
    return () => {
      observer.disconnect();
      win.removeEventListener('resize', clamp);
      for (const [name, fn] of Object.entries(events)) button.removeEventListener(name, fn, true);
    };
  }

  function watchLocalBackend(visible) {
    const offline = vue.ref(false);
    vue.watch(visible, (open, _, cleanup) => {
      if (!open) return;
      offline.value = false;
      let timer, request, stopped = false;
      const check = () => {
        const url = getConfig().backendUrl;
        const finish = ok => {
          if (stopped) return;
          offline.value = !ok;
          timer = setTimeout(check, ok ? 15000 : 4000);
        };
        try {
          // Express CORS handles preflight without running the answer handler.
          request = GM_xmlhttpRequest({
            method: 'OPTIONS', url, timeout: 3000,
            onload: res => finish(res.status >= 200 && res.status < 300),
            onerror: () => finish(false), ontimeout: () => finish(false)
          });
        } catch { finish(false); }
      };
      cleanup(() => { stopped = true; clearTimeout(timer); request?.abort?.(); });
      check();
    }, { immediate: true });
    return offline;
  }

  function openLocalSettings() {
    return mountLocalSettings(document, getConfig, async (config) => {
      const plain = JSON.parse(JSON.stringify(config));
      await Promise.resolve(_GM_setValue('config', plain));
      quizfixSavedConfig = plain;
    });
  }

  const Typr$1 = getDefaultExportFromCjs(Typr), questionType = { "单选题": "0", "多选题": "1", "填空题": "2", "判断题": "3", "简答题": "4", "名词解释": "5", "论述题": "6", "计算题": "7" }, log = (data, type = "info") => {
    var _a;
    const style = `color: ${{ info: "orange", success: "green", error: "red" }[type]}; font-weight: bold;`;
    if (Array.isArray(data) || "object" == typeof data ? console.log(`%c${JSON.stringify(data, null, 2)}`, style) : console.log(`%c${data}`, style), defaultConfig$1.debugger) {
      const caller = (((_a = new Error().stack) == null ? void 0 : _a.split("\n")) || [])[2].trim();
      console.log(`${caller}`);
    }
  }, sleep = (time) => new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 1e3 * time);
  }), waitIframeLoaded = (iframe) => new Promise((resolve) => {
    const timer = setInterval(() => {
      var _a;
      iframe.contentDocument && "complete" === ((_a = iframe.contentDocument) == null ? void 0 : _a.readyState) ? (clearInterval(timer), resolve()) : iframe.addEventListener("load", () => {
        clearInterval(timer), resolve();
      });
    }, 100);
  }), waitElementLoaded = (iframeWindow, selector) => new Promise((resolve) => {
    const timer = setInterval(() => {
      iframeWindow.document.querySelector(selector) && (clearInterval(timer), resolve());
    }, 100);
  }), removeHtml = (html) => null == html ? "" : html.replace(/<((?!img|sub|sup|br)[^>]+)>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").replace(/<br\s*\/?>/g, "\n").replace(/<img.*?src="(.*?)".*?>/g, '<img src="$1"/>').trim(), cl = (str) => str.replace(/^【.*?】\s*/, "").replace(/\s*（\d+\.\d+分）$/, ""), getChapterQuestion = (element) => {
    // Support both the original layout and the newTiMu structure used by newer course pages.
    const title = element.querySelector(".Zy_TItle .fontLabel, .Zy_TItle .clearfix, .fontLabel, .newZy_TItle");
    const stem = element.querySelector(".Zy_TItle .fontLabel, .fontLabel");
    const typeInput = element.querySelector('input[name^="answertype"]');
    const typeLabel = element.querySelector(".newZy_TItle, .Zy_TItle");
    const typeName = (typeLabel?.textContent || title?.textContent || "").match(/(?:【|\[)(单选题|多选题|填空题|判断题|简答题|名词解释|论述题|计算题)(?:】|\])/ )?.[1]
      || (typeLabel?.textContent || "").match(/(单选题|多选题|填空题|判断题|简答题|名词解释|论述题|计算题)/)?.[1];
    const type = typeInput?.value || questionType[typeName];
    const question = cl(removeHtml((stem || title)?.innerHTML || ""));
    if (!question || !type) throw new Error("题干或题型无法识别");
    const list = element.querySelector("ul");
    const options = ["0", "1", "3"].includes(type) ? Array.from(list?.querySelectorAll("li") || [], (li) => {
      const content = li.querySelector(".after") || li.querySelector(".answer_p");
      if (content) return removeHtml(content.innerHTML).trim();
      const clone = li.cloneNode(true);
      clone.querySelectorAll('.num_option, .num_option_dx, input, script, style').forEach((node) => node.remove());
      return removeHtml(clone.innerHTML).replace(/^[A-Z][.、．]\s*/, "").trim();
    }) : [];
    if (["0", "1"].includes(type) && (options.length < 2 || options.some((x) => !x))) throw new Error("选项未完整加载");
    return { question, options, type, questionData: element.innerHTML, workType: "zj" };
  }, getQuestion = (type, html) => {
    let questionHtml, questionText, questionTypeId, optionHtml, tokenHtml, workType, optionText, index;
    switch (type) {
      case "1":
        return getChapterQuestion(html);
      case "2":
        workType = "zy", questionHtml = Array.from(html.querySelectorAll(".mark_name")), index = questionHtml[0].innerHTML.indexOf("</span>"), questionText = cl(removeHtml(questionHtml[0].innerHTML.substring(index + 7))), questionHtml[0].getElementsByTagName("span")[0].innerHTML.replace("(", "").replace(")", "").split(",")[0], questionTypeId = html.querySelectorAll("input[name^=answertype]")[0].value, optionHtml = Array.from(html.querySelectorAll(".answer_p")), tokenHtml = html.innerHTML, optionText = [];
        for (let i = 0; i < optionHtml.length; i++)
          optionText.push(removeHtml(optionHtml[i].innerHTML));
        return { question: questionText, options: optionText, type: questionTypeId, questionData: tokenHtml, workType };
    }
  }, decode = async (iframeWindow) => {
    var _a;
    const fontElements = iframeWindow.document.querySelectorAll('.font-cxsecret');
    if (!fontElements.length) return;
    const styleElements = iframeWindow.document.querySelectorAll("style");
    let tipElement = null;
    if (styleElements.forEach((styleElement) => {
      var _a2;
      -1 !== ((_a2 = styleElement.textContent) == null ? void 0 : _a2.indexOf("font-cxsecret")) && (tipElement = styleElement);
    }), !tipElement)
      throw new Error('检测到混淆字体，但未找到字体样式');
    const fontMatch = (_a = tipElement.textContent) == null ? void 0 : _a.match(/base64,([A-Za-z0-9+/=\s]+)["']/);
    if (!fontMatch)
      throw new Error('检测到混淆字体，但未找到内嵌字体数据');
    const table = await loadQuizFontTable();
    const fontData = ((base64) => {
      const decodedData = atob(base64), array = new Uint8Array(decodedData.length);
      for (let i = 0; i < decodedData.length; i++)
        array[i] = decodedData.charCodeAt(i);
      return array;
    })(fontMatch[1]), font = Typr$1.parse(fontData);
    let text = {};
    for (let i = 19968; i < 40870; i++) {
      let t = Typr$1.U.codeToGlyph(font, i);
      if (t) {
        t = Typr$1.U.glyphToPath(font, t);
        const code = table[md5(JSON.stringify(t)).slice(24)];
        if (Number.isInteger(code)) text[i] = code;
      }
    }
    // Validate before changing the DOM; replace once to avoid chained character substitutions.
    const changes = new Map();
    for (const element of fontElements) {
      const walker = iframeWindow.document.createTreeWalker(element, 4 /* SHOW_TEXT */);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const decoded = node.nodeValue.replace(/[\u4e00-\u9fa5]/g, char => {
          const code = char.charCodeAt(0);
          if (text[code] != null) return String.fromCharCode(text[code]);
          if (Typr$1.U.codeToGlyph(font, code)) throw new Error('字体字典未匹配题目字符，请更新字体字典后重试');
          return char;
        });
        changes.set(node, decoded);
      }
    }
    changes.forEach((value, node) => { node.nodeValue = value; });
    fontElements.forEach(element => element.classList.remove('font-cxsecret'));
  }, getAnswers = async (questionData) => {
    // Use the bundled JS server.
    const response = await new Promise((resolve, reject) => {
      GM_xmlhttpRequest({
        method: "POST",
        url: getConfig().backendUrl,
        headers: { "Content-Type": "application/json" },
        data: JSON.stringify({
          question: questionData.question,
          options: questionData.options,
          type: questionData.type,
          questionData: questionData.questionData,
          workType: questionData.workType
        }),
        timeout: 45000,
        onload: (res) => {
          if (res.status !== 200) return reject(new Error(`本地后端 HTTP ${res.status}`));
          try { resolve(JSON.parse(res.responseText)); }
          catch (_) { reject(new Error("本地后端返回的 JSON 无法解析")); }
        },
        onerror: () => reject(new Error("无法连接本地 JS 后端 127.0.0.1:3000")),
        ontimeout: () => reject(new Error("本地 JS 后端答题超时"))
      });
    });
    if (response.code !== 200) throw new Error(response.msg || "本地后端答题失败");
    if (questionData.workType === 'ks' && ['0','1','3'].includes(questionData.type) && response.data?.strictExamAnswer !== true) {
      throw new Error('请重启更新后的本地 JS 后端以启用考试答案校验');
    }
    const answers = response.data?.answer;
    if (!Array.isArray(answers) || answers.length === 0 || !answers.some((x) => String(x).trim())) {
      throw new Error("本地后端未返回答案");
    }
    console.info("本地 JS 后端已返回答案", { question: questionData.question, count: answers.length });
    return [{ form: "本地 JS 后端", answer: answers }];
  }, fillAnswer = (answer, questionData, html, iframeWindow) => {
    answer = answer.filter((item) => item.answer.length > 0), console.log(answer);
    for (let i = 0; i < answer.length; i++) {
      if ("string" == typeof answer[i].answer) {
        if (-1 !== answer[i].answer.indexOf("付费题库") || -1 !== answer[i].answer.indexOf("暂无答案") || "略" == answer[i].answer)
          continue;
        answer[i].answer = [answer[i].answer];
      }
      let tmp = setAnswer(answer[i].answer, questionData, html, iframeWindow);
      if (tmp)
        return tmp;
    }
    return false;
  }, setAnswer = (answer, questionData, html, iframeWindow) => {
    switch (questionData.type) {
      case "0":
      case "1":
        return fillChoiceOnce(html, answer, questionData) ? answer : false;
      case "3":
        return fillJudgeOnce(html, answer) ? answer : false;
      case "2":
      case "9":
      case "4":
      case "5":
      case "6":
      case "7":
        return $$1(html).find("textarea").length == answer.length && (clearCurrent(html, iframeWindow), $$1(html).find("textarea").each(function(index) {
          iframeWindow.UE.getEditor($$1(this).attr("name")).ready(function() {
            this.setContent(answer[index].replace(/第.空:/g, ""));
          });
        }), answer);
      default:
        return false;
    }
  }, matchAnswer = (answer, options) => {
    // 优化4：增强的答案匹配逻辑，支持精确匹配和模糊匹配

    // 清理答案数组
    answer = ((answer2) => {
      if (answer2 instanceof Array) {
        answer2 = answer2.filter(function(item) {
          return null !== item;
        });
        for (let i2 = 0; i2 < answer2.length; i2++)
          answer2[i2] = removeHtml(answer2[i2]);
      } else
        "string" == typeof answer2 && (answer2 = cl(answer2));
      return answer2;
    })(answer);

    // 第一轮：精确匹配（优先级最高）
    const matchArr = [];
    const matched = new Set(); // 记录已匹配的选项索引

    for (let i = 0; i < answer.length; i++) {
      for (let j = 0; j < options.length; j++) {
        if (!matched.has(j) && answer[i] == options[j]) {
          matchArr.push(j);
          matched.add(j);
          break; // 每个答案只匹配一次
        }
      }
    }

    // 如果精确匹配成功，直接返回
    if (matchArr.length === answer.length) {
      shouldDebug() && console.log("✅ 精确匹配成功", { answers: answer.length, matched: matchArr.length });
      return matchArr;
    }

    // 第二轮：模糊匹配（仅针对未匹配的答案）
    const fuzzyMatches = [];

    for (let i = 0; i < answer.length; i++) {
      let bestMatch = { optionIndex: -1, similarity: 0, method: "none" };

      for (let j = 0; j < options.length; j++) {
        // 跳过已精确匹配的选项
        if (matched.has(j)) continue;

        // 尝试模糊匹配
        const result = fuzzyMatch(answer[i], options[j], 0.75); // 阈值0.75

        if (result.match && result.similarity > bestMatch.similarity) {
          bestMatch = {
            optionIndex: j,
            similarity: result.similarity,
            method: result.method
          };
        }
      }

      // 如果找到了足够好的匹配
      if (bestMatch.optionIndex !== -1) {
        fuzzyMatches.push({
          answerIndex: i,
          optionIndex: bestMatch.optionIndex,
          similarity: bestMatch.similarity,
          method: bestMatch.method
        });
      }
    }

    // 按相似度降序排序，优先选择相似度高的匹配
    fuzzyMatches.sort((a, b) => b.similarity - a.similarity);

    // 添加模糊匹配结果（避免重复）
    const usedOptions = new Set(matched);
    for (const match of fuzzyMatches) {
      if (!usedOptions.has(match.optionIndex)) {
        matchArr.push(match.optionIndex);
        usedOptions.add(match.optionIndex);
        shouldDebug() && console.log("🔍 模糊匹配", {
          answer: answer[match.answerIndex],
          option: options[match.optionIndex],
          similarity: match.similarity.toFixed(2),
          method: match.method
        });
      }
    }

    // 输出最终匹配结果
    if (matchArr.length > 0) {
      shouldDebug() && console.log("✅ 匹配完成", {
        total: answer.length,
        exactMatch: matched.size,
        fuzzyMatch: matchArr.length - matched.size,
        indices: matchArr
      });
    } else {
      shouldDebug() && console.log("⚠️ 无匹配结果", { answers: answer, options: options });
    }

    return matchArr;
  }, clearCurrent = (item, iframeWindow) => {
    $$1(item).find(".answerBg, .textDIV, .eidtDiv").each(function() {
      ($$1(this).find(".check_answer").length || $$1(this).find(".check_answer_dx").length) && $$1(this).click();
    }), $$1(item).find("textarea").each(function() {
      iframeWindow.UE.getEditor($$1(this).attr("name")).ready(function() {
        this.setContent("");
      });
    }), $$1(item).find(":radio, :checkbox").prop("checked", false), $$1(item).find("textarea").each(function() {
      iframeWindow.UE.getEditor($$1(this).attr("name")).ready(function() {
        this.setContent("");
      });
    });
  }, useAskStore = pinia$1.defineStore({ id: "ask", state: () => ({ dialogVisible: true, count: 0, questionList: [], task: { name: "暂未加载", work: { questionList: [], inx: 0 }, video: [], log: [], status: "" } }), actions: { reset() {
    this.task.name = "暂未加载", this.task.work = { questionList: [], inx: 0 }, this.task.video = [], this.task.status = "", this.count = 0;
  }, select(index) {
    this.task.work.questionList[index].selected = true, this.task.work.inx = index;
    try {
      this.task.work.questionList[index].dom.scrollIntoView({ block: "center" });
    } catch (e) {
      log(e, "error");
    }
  }, get(index) {
    return this.task.work.questionList[index];
  }, insert(question) {
    this.task.work.questionList.push(question);
  }, update(index, question) {
    this.task.work.questionList[index] = question;
  }, log(msg, level = "info") {
    if (msg === "准备自动切换到下一章节" && this.task.log[this.task.log.length - 1]?.msg === msg) return;
    this.task.log.length > 20 && this.task.log.shift(), this.task.log.push({ time: (/* @__PURE__ */ new Date()).toLocaleTimeString(), msg, type: level });
  }, msg(msg) {
    this.task.status = msg;
  } } }), _sfc_main = vue.defineComponent({ setup() {
    const askstore = useAskStore(), { dialogVisible, count, questionList, task } = pinia$1.storeToRefs(askstore), askActiveName = vue.ref("first"), askActiveNames = vue.ref(["1"]), msg = vue.ref("<h3>本脚本仅用于学习交流，请24h内删除</h3><br><p style='color:red;'>禁止用于各种非法用途，否则后果自负</p><br><p>本脚本答题均来源于AI，不对准确率负责，请自行判断、评估是否使用。</p>"), formstoreObj = useformStore(), { forminput, dialogV, activeName } = pinia$1.storeToRefs(formstoreObj), ruleFormRef = vue.ref(), rules = vue.reactive({ interval: [{ required: true, message: "间隔时间不能为空" }, { type: "number", message: "间隔时间必须为数字" }, { validator: (rule, value) => value >= 0 ? Promise.resolve() : Promise.reject("间隔时间必须大于等于0") }], answerInterval: [{ required: true, message: "答题间隔不能为空" }, { type: "number", message: "答题间隔必须为数字" }, { validator: (rule, value) => value >= 0 ? Promise.resolve() : Promise.reject("答题间隔必须大于等于0") }], token: [{ validator: (rule, value) => {
      if (value) {
        return /^[a-zA-Z0-9]{6,}$/.test(value) ? Promise.resolve() : Promise.reject("token格式错误");
      }
      return Promise.resolve();
    } }] });
    const backendOffline = watchLocalBackend(dialogVisible);
    const taskButton = vue.ref(null);
    let detachButton;
    vue.onMounted(() => {
      const button = taskButton.value?.$el;
      if (button) detachButton = bindTaskButton(button, button.ownerDocument.defaultView);
    });
    vue.onUnmounted(() => detachButton?.());
    return { taskButton, backendOffline, count, dialogVisible, questionList, askActiveName, askActiveNames, task, msg, Aim: aim_default, handleClick: (e) => {
      askstore.select(e);
    }, dialogV, activeName, ruleFormRef, forminput, rules, submitForm: async (formEl) => {
      formEl && await formEl.validate((valid, fields) => {
        valid && (formstoreObj.saveConfig(forminput.value), ElementPlus.ElNotification({ title: "Success", message: "配置保存成功,请自行刷新页面", type: "success" }), dialogV.value = false);
      });
    }, userConfig, Setting: setting_default };
  } }), _hoisted_1 = { class: "dialog-footer" }, _hoisted_2 = { key: 0 }, _hoisted_3 = { class: "question_div" }, _hoisted_4 = { class: "question_ti" }, _hoisted_5 = { key: 0 }, _hoisted_6 = { key: 1 }, _hoisted_7 = { key: 2 }, _hoisted_8 = ["innerHTML"], _hoisted_9 = { key: 0, style: { "margin-top": "20px" } }, _hoisted_10 = { key: 1 }, _hoisted_11 = { key: 2 }, _hoisted_12 = { height: "100px" }, _hoisted_13 = ["innerHTML"];
  const Ask = _export_sfc(_sfc_main, [["render", function(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_el_button = vue.resolveComponent("el-button"), _component_el_switch = vue.resolveComponent("el-switch"), _component_el_input = vue.resolveComponent("el-input"), _component_el_input_number = vue.resolveComponent("el-input-number"), _component_el_option = vue.resolveComponent("el-option"), _component_el_select = vue.resolveComponent("el-select"), _component_el_checkbox = vue.resolveComponent("el-checkbox"), _component_el_checkbox_group = vue.resolveComponent("el-checkbox-group"), _component_el_tooltip = vue.resolveComponent("el-tooltip"), _component_el_form_item = vue.resolveComponent("el-form-item"), _component_el_tab_pane = vue.resolveComponent("el-tab-pane"), _component_el_tabs = vue.resolveComponent("el-tabs"), _component_el_form = vue.resolveComponent("el-form"), _component_el_dialog = vue.resolveComponent("el-dialog"), _component_el_text = vue.resolveComponent("el-text"), _component_el_skeleton = vue.resolveComponent("el-skeleton"), _component_el_card = vue.resolveComponent("el-card"), _component_el_divider = vue.resolveComponent("el-divider"), _component_el_col = vue.resolveComponent("el-col"), _component_el_row = vue.resolveComponent("el-row"), _component_el_scrollbar = vue.resolveComponent("el-scrollbar"), _component_el_tag = vue.resolveComponent("el-tag"), _component_el_alert = vue.resolveComponent("el-alert"), _component_el_empty = vue.resolveComponent("el-empty");
    return vue.openBlock(), vue.createElementBlock(vue.Fragment, null, [vue.createVNode(_component_el_button, { type: "primary", id: "askbutton", icon: _ctx.Setting, circle: "", onClick: _cache[0] || (_cache[0] = ($event) => openLocalSettings()) }, null, 8, ["icon"]), vue.createVNode(_component_el_dialog, { modelValue: _ctx.dialogV, "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => _ctx.dialogV = $event), title: "📚超星学习通AI助手", width: "420px", modal: true, center: "", draggable: "", borderRadius: "12px", boxShadow: "0 8px 32px rgba(0,0,0,0.2)" }, { footer: vue.withCtx(() => [vue.createElementVNode("span", _hoisted_1$1, [vue.createVNode(_component_el_button, { onClick: _cache[2] || (_cache[2] = ($event) => _ctx.dialogV = false) }, { default: vue.withCtx(() => [vue.createTextVNode("取消")]), _: 1 }), vue.createVNode(_component_el_button, { type: "primary", onClick: _cache[3] || (_cache[3] = ($event) => _ctx.submitForm(_ctx.ruleFormRef)) }, { default: vue.withCtx(() => [vue.createTextVNode("保存")]), _: 1 })])]), default: vue.withCtx(() => [vue.createVNode(_component_el_form, { ref: "ruleFormRef", rules: _ctx.rules, model: _ctx.forminput, class: "demo-ruleForm" }, { default: vue.withCtx(() => [vue.createVNode(_component_el_tabs, { class: "demo-tabs", modelValue: _ctx.activeName, "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => _ctx.activeName = $event) }, { default: vue.withCtx(() => [(vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.userConfig, (item) => (vue.openBlock(), vue.createBlock(_component_el_tab_pane, { key: item.name, label: item.label, name: item.name }, { default: vue.withCtx(() => [(vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(item.config, (item1) => (vue.openBlock(), vue.createBlock(_component_el_form_item, { label: item1.label, prop: item1.name }, { default: vue.withCtx(() => [vue.createVNode(_component_el_tooltip, { class: "box-item", effect: "dark", content: item1.desc || "", placement: "top" }, { default: vue.withCtx(() => ["switch" === item1.type ? (vue.openBlock(), vue.createBlock(_component_el_switch, { key: 0, modelValue: _ctx.forminput[item1.name], "onUpdate:modelValue": ($event) => _ctx.forminput[item1.name] = $event }, null, 8, ["modelValue", "onUpdate:modelValue"])) : "input" === item1.type ? (vue.openBlock(), vue.createBlock(_component_el_input, { key: 1, modelValue: _ctx.forminput[item1.name], "onUpdate:modelValue": ($event) => _ctx.forminput[item1.name] = $event }, null, 8, ["modelValue", "onUpdate:modelValue"])) : "number" === item1.type ? (vue.openBlock(), vue.createBlock(_component_el_input_number, { key: 2, modelValue: _ctx.forminput[item1.name], "onUpdate:modelValue": ($event) => _ctx.forminput[item1.name] = $event }, null, 8, ["modelValue", "onUpdate:modelValue"])) : "select" === item1.type ? (vue.openBlock(), vue.createBlock(_component_el_select, { key: 3, modelValue: _ctx.forminput[item1.name], "onUpdate:modelValue": ($event) => _ctx.forminput[item1.name] = $event, placeholder: "请选择" }, { default: vue.withCtx(() => [(vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(item1.options, (item2) => (vue.openBlock(), vue.createBlock(_component_el_option, { key: item2.value, label: item2.label, value: item2.value }, null, 8, ["label", "value"]))), 128))]), _: 2 }, 1032, ["modelValue", "onUpdate:modelValue"])) : "checkbox" === item1.type ? (vue.openBlock(), vue.createBlock(_component_el_checkbox_group, { key: 4, modelValue: _ctx.forminput[item1.name], "onUpdate:modelValue": ($event) => _ctx.forminput[item1.name] = $event }, { default: vue.withCtx(() => [(vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(item1.options, (item2) => (vue.openBlock(), vue.createBlock(_component_el_checkbox, { key: item2.value, label: item2.value, name: item2.value }, { default: vue.withCtx(() => [vue.createTextVNode(vue.toDisplayString(item2.label), 1)]), _: 2 }, 1032, ["label", "name"]))), 128))]), _: 2 }, 1032, ["modelValue", "onUpdate:modelValue"])) : vue.createCommentVNode("", true)]), _: 2 }, 1032, ["content"])]), _: 2 }, 1032, ["label", "prop"]))), 256))]), _: 2 }, 1032, ["label", "name"]))), 128))]), _: 1 }, 8, ["modelValue"])]), _: 1 }, 8, ["rules", "model"])]), _: 1 }, 8, ["modelValue"]), (vue.openBlock(), vue.createBlock(vue.Teleport, { to: "body" }, [vue.createVNode(_component_el_button, { id: "zeokdjg", ref: "taskButton", type: "success", plain: "", round: "", icon: _ctx.Aim, onClick: _cache[5] || (_cache[5] = ($event) => _ctx.dialogVisible = !_ctx.dialogVisible) }, { default: vue.withCtx(() => [vue.createTextVNode(vue.toDisplayString("暂未加载" == _ctx.task.name ? "等待任务加载" : "正在完成:" + _ctx.task.name), 1)]), _: 1 }, 8, ["icon"]), vue.createVNode(_component_el_dialog, { modelValue: _ctx.dialogVisible, "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => _ctx.dialogVisible = $event), width: "400px", title: "📚超星学习通AI助手", modal: false, "append-to-body": false, "lock-scroll": false, center: "", draggable: "" }, { default: vue.withCtx(() => [vue.createElementVNode("div", { style: { "display": "flex", "align-items": "center", "justify-content": "center", "flex-direction": "column", "gap": "16px", "margin-bottom": "20px" } }, [vue.createVNode(_component_el_button, { type: "primary", onClick: _cache[6] || (_cache[6] = ($event) => openLocalSettings()), plain: "" }, { default: vue.withCtx(() => [vue.createTextVNode("打开配置")]), _: 1 }), _ctx.backendOffline ? vue.createVNode(_component_el_text, { size: "large", type: "danger", style: { "display": "block", "width": "100%", "text-align": "center", "font-weight": "600", "animation": "pulse 2s infinite" } }, { default: vue.withCtx(() => [vue.createTextVNode("本地 JS 后端未连接")]), _: 1 }) : null]), vue.createVNode(_component_el_tabs, { modelValue: _ctx.askActiveName, "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => _ctx.askActiveName = $event), class: "demo-tabs" }, { default: vue.withCtx(() => [vue.createVNode(_component_el_tab_pane, { label: "运行框", name: "first" }, { default: vue.withCtx(() => [_ctx.task.work.questionList.length > 0 ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_2, [vue.createElementVNode("div", _hoisted_3, [vue.createVNode(_component_el_card, { shadow: "hover" }, { default: vue.withCtx(() => [vue.createElementVNode("h1", _hoisted_4, [vue.createVNode(_component_el_text, { size: "large", truncated: "", style: { "font-weight": "600", "color": "#333" } }, { default: vue.withCtx(() => [vue.createTextVNode(vue.toDisplayString(_ctx.task.work.inx + 1 + "." + _ctx.task.work.questionList[_ctx.task.work.inx].question), 1)]), _: 1 })]), _ctx.task.work.questionList[_ctx.task.work.inx].answer ? (vue.openBlock(), vue.createElementBlock("p", _hoisted_6, [vue.createElementVNode("p", { style: { "background": "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)", "padding": "12px", "border-radius": "8px", "margin": "8px 0", "box-shadow": "0 2px 4px rgba(0,0,0,0.1)" } }, [vue.createElementVNode("pre", { style: { "margin": "0", "font-family": "inherit", "font-size": "14px", "line-height": "1.5", "white-space": "pre-wrap", "overflow-wrap": "anywhere" } }, vue.toDisplayString(_ctx.task.work.questionList[_ctx.task.work.inx].answer), 1)])])) : (vue.openBlock(), vue.createElementBlock("p", _hoisted_5, [vue.createVNode(_component_el_skeleton, { rows: 3, animated: "" })]))]), _: 1 })]), "考试" != _ctx.task.name ? (vue.openBlock(), vue.createBlock(_component_el_divider, { key: 0 }, { default: vue.withCtx(() => [vue.createTextVNode(" 题号 ")]), _: 1 })) : vue.createCommentVNode("", true), "考试" != _ctx.task.name ? (vue.openBlock(), vue.createBlock(_component_el_scrollbar, { key: 1, height: "100px" }, { default: vue.withCtx(() => [vue.createVNode(_component_el_row, null, { default: vue.withCtx(() => [(vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.task.work.questionList, (item, index) => (vue.openBlock(), vue.createBlock(_component_el_col, { span: 4, key: index }, { default: vue.withCtx(() => [vue.createVNode(_component_el_button, { type: item.status || "info", plain: "", class: "question_btn", onClick: ($event) => _ctx.handleClick(index), style: { "transform": "scale(1)", "transition": "all 0.2s ease" } }, { default: vue.withCtx(() => [vue.createTextVNode(vue.toDisplayString(index + 1), 1)]), _: 2 }, 1032, ["type", "onClick"])]), _: 2 }, 1024))), 128))]), _: 1 })]), _: 1 })) : vue.createCommentVNode("", true)])) : _ctx.task.video.status ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_10, [vue.createVNode(_component_el_alert, { title: "倍速有风险，挂科两行泪", type: "error", center: "", "show-icon": "" }), vue.createVNode(_component_el_text, { class: "mx-1", size: "large", type: "danger", style: { "font-weight": "600", "background": "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)", "-webkit-background-clip": "text", "-webkit-text-fill-color": "transparent", "background-clip": "text" } }, { default: vue.withCtx(() => [vue.createTextVNode(" 正在完成视频任务 ")]), _: 1 })])) : (vue.openBlock(), vue.createElementBlock("div", _hoisted_11, [vue.createElementVNode("div", _hoisted_12, [vue.createVNode(_component_el_empty, { description: _ctx.task.name }, null, 8, ["description"])])]))]), _: 1 }), vue.createVNode(_component_el_tab_pane, { label: "运行日志", name: "second" }, { default: vue.withCtx(() => [vue.createVNode(_component_el_scrollbar, { height: "200px" }, { default: vue.withCtx(() => [vue.createVNode(_component_el_row, null, { default: vue.withCtx(() => [vue.createVNode(_component_el_col, { span: 24 }, { default: vue.withCtx(() => [(vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.task.log, (item, index) => (vue.openBlock(), vue.createElementBlock("p", { key: index, class: "cx_log" }, [vue.createVNode(_component_el_text, { size: "small", type: "info", class: "mx-1", style: { "font-weight": "500" } }, { default: vue.withCtx(() => [vue.createTextVNode(vue.toDisplayString(item.time), 1)]), _: 2 }, 1024), vue.createVNode(_component_el_text, { class: "mx-1", type: "info" == item.type ? "" : item.type, style: "success" == item.type ? { "color": "#67c23a", "font-weight": "500" } : "error" == item.type ? { "color": "#f56c6c", "font-weight": "500" } : "warning" == item.type ? { "color": "#e6a23c", "font-weight": "500" } : { "font-weight": "500" } }, { default: vue.withCtx(() => [vue.createTextVNode(vue.toDisplayString(" " + item.msg), 1)]), _: 2 }, 1032, ["type"])]))), 128))]), _: 1 })]), _: 1 })]), _: 1 })]), _: 1 }), vue.createVNode(_component_el_tab_pane, { label: "公告", name: "msg" }, { default: vue.withCtx(() => [vue.createVNode(_component_el_card, { shadow: "hover" }, { default: vue.withCtx(() => [vue.createElementVNode("div", { innerHTML: _ctx.msg }, null, 8, _hoisted_13)]), _: 1 })]), _: 1 })]), _: 1 }, 8, ["modelValue"]), vue.createElementVNode("p", null, [_ctx.task.status ? (vue.openBlock(), vue.createBlock(_component_el_tag, { key: 0, style: { "background": "linear-gradient(135deg, #667eea 0%, #38b2ac 100%)", "color": "white", "border-radius": "12px", "padding": "4px 12px", "font-weight": "600", "height": "auto", "max-width": "100%", "white-space": "normal", "overflow-wrap": "anywhere", "line-height": "1.5" } }, { default: vue.withCtx(() => [vue.createTextVNode(vue.toDisplayString(_ctx.task.status), 1)]), _: 1 })) : vue.createCommentVNode("", true)])]), _: 1 }, 8, ["modelValue"])]))], 64);
  }], ["__scopeId", "data-v-c3c6b09f"]]);
  class Cx {
    constructor() {
      __publicField(this, "app");
      __publicField(this, "askStore");
      __publicField(this, "ServerApi");
      __publicField(this, "defaultConfig");
      this.app = vue.createApp(Ask).use(ElementPlus).use(pinia$1.createPinia()), this.askStore = useAskStore(), this.ServerApi = new ServerApi(), this.defaultConfig = getConfig(), this.app.mount((() => {
        const div = _unsafeWindow.top.document.createElement("div");
        return div.id = "xxxxzx", _unsafeWindow.top.document.getElementById(div.id) || _unsafeWindow.top.document.body.append(div), div;
      })());
    }
    innerbook() {
    }
    async audio(iframeWindow) {
      const releaseFocus = preserveMediaFocus(iframeWindow);
      try {
      this.askStore.reset(), this.askStore.task.name = "视频音频";
      const audio = iframeWindow.document.getElementById("audio_html5_api");
      return audio.muted = true, audio.autoplay = true, audio.volume = 0, audio.play().then(function() {
        console.log("播放成功");
      }).catch(function(error) {
        "NotAllowedError" === error.name ? ElementPlus.ElMessageBox.alert("由于自动播放需要用户点击过浏览器，请确认即可", "温馨提示", { confirmButtonText: "确认", callback: () => {
          audio.play();
        } }) : console.error("视频播放失败，原因：", error);
      }), await new Promise((resolve) => {
        const finish = () => {
          clearInterval(intervalId);
          audio.removeEventListener('ended', finish);
          iframeWindow.removeEventListener('pagehide', finish);
          resolve();
        };
        const intervalId = setInterval(() => {
          audio.ended ? finish() : audio.paused && audio.play().catch(error => {
            shouldDebug() && console.warn('音频播放失败', error);
          });
        }, 1e3);
        audio.addEventListener('ended', finish);
        iframeWindow.addEventListener('pagehide', finish);
      });
      } finally { releaseFocus(); }
    }
    async video(iframeWindow, job = {}) {
      let checkPlayback;
      const releaseFocus = preserveMediaFocus(iframeWindow, () => checkPlayback?.());
      try {
      this.askStore.reset();
      this.askStore.task.name = "视频";
      this.askStore.task.video.status = 1;
      await waitElementLoaded(iframeWindow, "#video_html5_api, video");
      const doc = iframeWindow.document;
      const videoQuiz = createVideoQuizController(iframeWindow, this.askStore);
      const syncVideoQuiz = () => videoQuiz.sync();
      return await new Promise((resolve) => {
        let media = null, timer, finished = false, lastLoggedPercent = -10;
        let playPending = null, lastPlayAttempt = 0, launchAttempted = false;
        let lastTime, lastProgress, lastRecovery, healthySince, speedLimit, configuredSpeed;
        let buffering, stalled, failure;
        // Estimate active wall time per video. A seek, pause or stalled clock earns no time.
        let activeSeconds = 0, sample, maxMode = false, maxLabel = '', endAt = null, replayed = false;
        const sampleProgress = () => {
          const now = Date.now(), pos = media.currentTime;
          const running = !media.paused && !media.seeking && !media.ended && !media.error && media.readyState >= 2;
          if (sample?.running && running) {
            // Background timers may fire late. Compare progress with the full elapsed interval.
            const dt = (now - sample.now) / 1000;
            const delta = pos - sample.pos;
            if (dt > 0 && delta > 0.001 && delta <= dt * Math.max(sample.rate, media.playbackRate) + 0.5) {
              activeSeconds += Math.min(dt, delta / sample.rate);
            }
          }
          sample = { now, pos, running, rate: media.playbackRate || 1 };
        };
        const resetSample = () => { sample = null; };
        const completedJob = () => job.passed || [job.icon, job.icon?.parentElement].some(el => el?.classList.contains('ans-job-finished'));
        const maxRate = () => {
          if (job.optional) {
            maxLabel = '非任务点';
            return 16;
          }
          const duration = media.duration;
          if (!(duration > 0 && Number.isFinite(duration))) {
            maxLabel = '等待时长';
            return 2;
          }
          let rt = 0.9;
          try {
            const value = Number(iframeWindow.videojs?.getPlayers?.()?.video?.options_?.rt);
            if (value > 0 && value <= 1) rt = value;
          } catch { /* Some players do not expose their options. */ }
          const remaining = Math.ceil(duration * rt / 2) + 75 - Math.floor(activeSeconds);
          maxLabel = remaining > 0 ? '有效播放 ' + Math.floor(activeSeconds) + 's' : '等待任务确认';
          if (remaining <= 0) return 2;
          const rate = (duration - media.currentTime) / remaining;
          return Math.min(3, Math.max(1, Math.floor(rate * 100) / 100));
        };
        // A new CDN can briefly expose a zero clock while the same video reloads.
        let sourceHost = '', lastPosition = 0, switchWindow = null;
        const trackSource = () => {
          if (!media || !maxMode || job.optional) return;
          let source;
          try { source = new URL(media.currentSrc || media.src, iframeWindow.location.href); }
          catch { return; }
          if (!media.currentSrc && !media.src || !['http:', 'https:'].includes(source.protocol)) return;
          if (sourceHost && source.hostname !== sourceHost) {
            switchWindow = lastPosition > 5 ? { from: lastPosition, until: Date.now() + 30000, skipped: 0 } : null;
            lastPosition = 0;
          }
          sourceHost = source.hostname;
          if (!media.seeking && media.currentTime > 0) lastPosition = media.currentTime;
        };
        let stopObserving;
        const observeCompletion = () => {
          const proto = iframeWindow.XMLHttpRequest?.prototype;
          if (!proto || job.optional || stopObserving) return;
          const original = proto.open, send = proto.send;
          const logs = new WeakMap();
          const observe = function(method, url, ...args) {
            const result = original.call(this, method, url, ...args);
            logs.delete(this);
            if (String(url).includes('/multimedia/log/')) {
              const target = media;
              const record = { target, url: String(url) };
              logs.set(this, record);
              this.addEventListener('load', () => {
                if (logs.get(this) !== record || finished || !maxMode || media !== target || this.status !== 200) return;
                try {
                  const response = this.responseType === 'json' ? this.response : JSON.parse(this.responseText);
                  if (response?.isPassed === true && getConfig().videoMax) {
                    job.passed = true;
                    Promise.resolve().then(completeIfPassed);
                  }
                } catch { /* Fall back to the task marker. */ }
              }, { once: true });
            }
            return result;
          };
          const store = this.askStore;
          const sendLog = function(...args) {
            const record = logs.get(this);
            if (record && record.target === media && !finished && maxMode && getConfig().videoMax) {
              trackSource();
              if (switchWindow && Date.now() >= switchWindow.until) switchWindow = null;
              if (switchWindow) {
                let url;
                try { url = new URL(record.url, iframeWindow.location.href); } catch {}
                const raw = url?.searchParams.get('playingTime');
                const position = Number(raw);
                if (url?.pathname.includes('/multimedia/log/') && url.searchParams.get('isdrag') === '0'
                    && raw?.trim() && Number.isFinite(position) && position >= 0) {
                  if (switchWindow.from - position > 5) {
                    const count = ++switchWindow.skipped;
                    logs.delete(this);
                    this.abort();
                    store.log(`MAX · 换线后忽略异常回退的播放心跳（第 ${count} 条）`, 'warning');
                    return;
                  }
                  switchWindow = null;
                }
              }
            }
            return send.apply(this, args);
          };
          stopObserving = () => {
            if (proto.open === observe) proto.open = original;
            if (proto.send === sendLog) proto.send = send;
            sourceHost = '';
            lastPosition = 0;
            switchWindow = null;
            stopObserving = null;
          };
          try {
            proto.open = observe;
            if (typeof send === 'function') proto.send = sendLog;
          } catch { stopObserving(); }
        };
        const resetWatch = () => {
          resetSample();
          endAt = null;
          playPending = null;
          lastPlayAttempt = lastRecovery = 0;
          lastTime = media.currentTime;
          lastProgress = Date.now();
          healthySince = speedLimit = null;
          buffering = stalled = failure = false;
        };
        const onBuffer = () => { resetSample(); buffering = true; healthySince = null; };
        const onError = () => {
          if (failure) return;
          failure = true;
          playPending = null;
          this.askStore.log(`视频加载失败（错误码 ${media.error?.code ?? '未知'}），请检查网络或刷新播放器`, 'warning');
        };
        const events = ['loadedmetadata', 'playing', 'ratechange'];
        let rateLock = null;
        let pauseLock = null;
        let timeLock = null;
        const guardPlaybackTime = element => {
          const original = Object.getOwnPropertyDescriptor(element, 'currentTime');
          let owner = element, descriptor;
          while (owner && !descriptor) {
            descriptor = Object.getOwnPropertyDescriptor(owner, 'currentTime');
            owner = Object.getPrototypeOf(owner);
          }
          if (!descriptor?.get || !descriptor?.set) return;
          // Read the actual media clock, never a cached or fabricated reporting position.
          const getter = function() { return descriptor.get.call(this); };
          const setter = function(value) {
            const actual = descriptor.get.call(this);
            const target = Number(value);
            if (this === element && !finished && element.isConnected && !element.ended
              && !element.paused && element.readyState >= 2 && actual > 0
              && Number.isFinite(target) && target >= 0 && target < actual - 0.1) {
              shouldDebug() && console.warn('已阻止播放期间的本地进度回退', { from: actual, to: target });
              return;
            }
            return descriptor.set.call(this, value);
          };
          try {
            Object.defineProperty(element, 'currentTime', { get: getter, set: setter, configurable: true });
            timeLock = { element, original, getter, setter };
          } catch (error) { shouldDebug() && console.warn('播放进度保护安装失败', error); }
        };
        const guardQuizPause = element => {
          const original = Object.getOwnPropertyDescriptor(element, 'pause');
          const nativePause = element.pause;
          const guardedPause = function(...args) {
            // Players may pause before inserting the quiz DOM. Guard the entire active task.
            if (this === element && !finished && element.isConnected && !element.ended) return;
            return nativePause.apply(this, args);
          };
          try {
            Object.defineProperty(element, 'pause', { value: guardedPause, configurable: true, writable: true });
            pauseLock = { element, original, guardedPause, nativePause };
          } catch (error) { shouldDebug() && console.warn('弹题暂停保护安装失败', error); }
        };
        const releaseRate = () => {
          if (!rateLock) return;
          const { element, original, defaultRate, applied } = rateLock;
          rateLock = null;
          try {
            if (element.defaultPlaybackRate === applied && defaultRate != null) element.defaultPlaybackRate = defaultRate;
            if (element.playbackRate === applied) element.playbackRate = original;
          } catch (error) { shouldDebug() && console.warn('恢复视频倍速失败', error); }
        };
        const applyRate = () => {
          if (!media || media.ended || finished) return;
          const config = getConfig();
          const dynamic = config.videoMax === true;
          const requested = dynamic ? maxRate() : config.videoSpeed;
          if (dynamic !== maxMode || (!dynamic && configuredSpeed !== requested)
              || (requested === 16 && configuredSpeed !== 16)) {
            speedLimit = healthySince = null;
          }
          maxMode = dynamic;
          if (maxMode) observeCompletion();
          else stopObserving?.();
          configuredSpeed = requested;
          const rate = Math.min(speedLimit ?? requested, requested);
          rateLock ??= { element: media, original: media.playbackRate, defaultRate: media.defaultPlaybackRate };
          if (rateLock.applying) return;
          rateLock.applying = true;
          rateLock.applied = rate;
          try {
            if ('defaultPlaybackRate' in media && Math.abs(media.defaultPlaybackRate - rate) > 0.001) media.defaultPlaybackRate = rate;
            if (Math.abs(media.playbackRate - rate) > 0.001) media.playbackRate = rate;
          } catch (error) { shouldDebug() && console.warn('倍速设置失败', error); }
          finally { if (rateLock) rateLock.applying = false; }
        };
        const unbind = () => {
          if (!media) return;
          if (timeLock) {
            const { element, original, getter, setter } = timeLock;
            const current = Object.getOwnPropertyDescriptor(element, 'currentTime');
            if (current?.get === getter && current?.set === setter) {
              if (original) Object.defineProperty(element, 'currentTime', original);
              else delete element.currentTime;
            }
            timeLock = null;
          }
          if (pauseLock) {
            const { element, original, guardedPause } = pauseLock;
            if (Object.getOwnPropertyDescriptor(element, 'pause')?.value === guardedPause) {
              if (original) Object.defineProperty(element, 'pause', original);
              else delete element.pause;
            }
            pauseLock = null;
          }
          events.forEach(event => media.removeEventListener(event, applyRate));
          releaseRate();
          media.removeEventListener('ended', finish);
          media.removeEventListener('seeking', resetSample);
          media.removeEventListener('pause', resetSample);
          media.removeEventListener('pause', resumePlayback);
          media.removeEventListener('waiting', onBuffer);
          media.removeEventListener('stalled', onBuffer);
          media.removeEventListener('error', onError);
          media.removeEventListener('loadstart', resetWatch);
          media.removeEventListener('loadstart', trackSource);
          media.removeEventListener('timeupdate', trackSource);
          sourceHost = '';
          lastPosition = 0;
          switchWindow = null;
          playPending = null;
        };
        const cleanup = completed => {
          finished = true;
          checkPlayback = null;
          stopObserving?.();
          completionObserver?.disconnect();
          videoQuiz.cancel();
          clearInterval(timer);
          unbind();
          iframeWindow.removeEventListener('pagehide', cancel);
          iframeWindow.removeEventListener('pageshow', tick);
          iframeWindow.removeEventListener('focus', tick);
          doc.removeEventListener?.('resume', tick);
          if (completed) {
            this.askStore.task.status = job.passed ? 'MAX · 视频任务已确认通过' : '本地播放结束';
            this.askStore.log(this.askStore.task.status, 'info');
          }
          resolve(completed);
        };
        const completeIfPassed = () => {
          if (finished || job.optional || !getConfig().videoMax || !completedJob()) return false;
          job.passed = true;
          const current = media;
          cleanup(true);
          // Pause only after removing the auto-resume handlers and restoring the player's pause().
          if (current && !current.ended && !current.paused) current.pause();
          return true;
        };
        const finish = () => {
          if (finished || completeIfPassed() || syncVideoQuiz()) return;
          if (getConfig().videoMax && !job.optional && !completedJob()) {
            endAt ??= Date.now();
            this.askStore.task.status = 'MAX · 播放结束，等待任务确认';
            if (Date.now() - endAt < 5000) return;
            if (replayed) {
              this.askStore.task.status = 'MAX · 重播后仍未确认，已停止自动切章';
              this.askStore.log(this.askStore.task.status, 'warning');
              cleanup(false);
              return;
            }
            replayed = true;
            switchWindow = null;
            lastPosition = 0;
            this.askStore.log('MAX · 任务尚未确认，重播一次', 'info');
            media.currentTime = 0;
            resetWatch();
            resumePlayback();
            return;
          }
          cleanup(true);
        };
        const cancel = event => { if (!finished && !event.persisted) cleanup(false); };
        const resumePlayback = () => {
          if (finished || !media || media.error || media.ended || !media.paused || playPending
            || Date.now() - lastPlayAttempt < 3000) return;
          const element = media;
          lastPlayAttempt = Date.now();
          // Time spent paused or waiting for a previous play request isn't a new stall.
          lastProgress = lastPlayAttempt;
          const attempt = playPending = {};
          // Defer until the player's pause/quiz handlers have finished this event.
          Promise.resolve().then(() => {
            if (attempt !== playPending || element !== media || !element.isConnected || element.ended) return;
            if (!launchAttempted) {
              launchAttempted = true;
              // Use the player UI for initial startup, as uXueScript does.
              const launch = doc.querySelector('.vjs-big-play-button');
              if (launch && !launch.disabled) launch.click();
            }
            if (element.paused) return element.play();
          }).then(() => {
            // A successful play must not throttle the next quiz-triggered pause.
            if (attempt === playPending && !element.paused) lastPlayAttempt = 0;
          }).catch(error => {
            if (attempt !== playPending) return;
            if (!syncVideoQuiz()) {
              this.askStore.task.status = '播放未启动，请点击视频播放按钮';
            }
            shouldDebug() && console.warn('视频播放失败', error);
          }).finally(() => { if (attempt === playPending) playPending = null; });
        };
        const watchProgress = () => {
          const now = Date.now();
          if (media.error) { onError(); return; }
          if (playPending && now - lastPlayAttempt >= 10000) {
            playPending = null;
            this.askStore.log('播放请求超时，重新检查播放状态', 'warning');
          }
          const position = media.currentTime;
          if (media.seeking || position !== lastTime) {
            const advancing = !media.seeking && position > lastTime && !media.paused;
            lastTime = position;
            lastProgress = now;
            stalled = false;
            if (advancing) {
              buffering = false;
              playPending = null;
              lastPlayAttempt = 0;
            }
            if (!advancing || media.readyState < 3) healthySince = null;
            else if (speedLimit !== null) {
              healthySince ??= now;
              if (now - healthySince >= 15000) {
                speedLimit = speedLimit * 2 >= configuredSpeed ? null : speedLimit * 2;
                healthySince = now;
                this.askStore.log(`缓冲恢复，倍速调整为 ${speedLimit ?? configuredSpeed}x`, 'info');
              }
            }
            return;
          }
          healthySince = null;
          if (media.paused || playPending || now - lastProgress < 8000 || (lastRecovery && now - lastRecovery < 15000)) return;
          lastRecovery = now;
          stalled = true;
          const rate = speedLimit ?? configuredSpeed;
          if (media.readyState < 3 && rate > 1) {
            speedLimit = Math.max(1, rate / 2);
            this.askStore.log(`缓冲不足，暂时降至 ${speedLimit}x`, 'warning');
          }
          // play() alone can be a no-op when paused is false. Keep the source and clock intact.
          this.askStore.log('视频进度停滞，尝试原地续播', 'warning');
          const pause = pauseLock?.nativePause ?? media.pause;
          pause.call(media);
        };
        const tick = () => {
          if (finished || completeIfPassed()) return;
          const next = doc.querySelector('#video_html5_api, video');
          if (next !== media) {
            unbind();
            media = next;
            launchAttempted = false;
            lastPlayAttempt = 0;
            if (media) {
              activeSeconds = 0;
              replayed = false;
              resetWatch();
              media.addEventListener('seeking', resetSample);
              media.addEventListener('pause', resetSample);
              media.muted = true;
              guardPlaybackTime(media);
              guardQuizPause(media);
              events.forEach(event => media.addEventListener(event, applyRate));
              media.addEventListener('ended', finish);
              media.addEventListener('pause', resumePlayback);
              media.addEventListener('waiting', onBuffer);
              media.addEventListener('stalled', onBuffer);
              media.addEventListener('error', onError);
              media.addEventListener('loadstart', resetWatch);
              media.addEventListener('loadstart', trackSource);
              media.addEventListener('timeupdate', trackSource);
              lastLoggedPercent = -10;
            }
          }
          if (!media) return;
          // Quiz processing and playback run independently, even while an answer is pending.
          const quizActive = syncVideoQuiz();
          if (media.ended) { finish(); return; }
          sampleProgress();
          watchProgress();
          applyRate();
          trackSource();
          if (sample) sample.rate = media.playbackRate || 1;
          resumePlayback();
          const state = failure ? '加载失败，请检查网络或刷新播放器' : media.seeking ? '定位中'
            : stalled ? '进度停滞，尝试恢复中' : media.paused ? '已暂停'
            : buffering || media.readyState < 3 ? '缓冲中' : '播放中';
          if (!quizActive) this.askStore.task.status = (maxMode ? 'MAX · ' + maxLabel + ' · ' : '') + '视频' + state;
          if (Number.isFinite(media.duration) && media.duration > 0) {
            const percent = Math.floor(media.currentTime / media.duration * 100);
            if (!quizActive) this.askStore.task.status += ` ${percent}% (${Math.floor(media.currentTime)}s/${Math.floor(media.duration)}s @ ${media.playbackRate}x)`;
            if (percent >= lastLoggedPercent + 10) {
              this.askStore.log(`视频播放进度: ${percent}%，实际倍速: ${media.playbackRate}x`, 'info');
              lastLoggedPercent = percent;
            }
          }
        };
        const completionObserver = job.icon && iframeWindow.MutationObserver
          ? new iframeWindow.MutationObserver(completeIfPassed) : null;
        if (completionObserver) {
          for (const target of [job.icon, job.icon.parentElement]) {
            if (target) completionObserver.observe(target, { attributes: true, attributeFilter: ['class'] });
          }
        }
        checkPlayback = tick;
        iframeWindow.addEventListener('pageshow', tick);
        iframeWindow.addEventListener('focus', tick);
        doc.addEventListener?.('resume', tick);
        iframeWindow.addEventListener('pagehide', cancel);
        timer = setInterval(tick, 1000);
        tick();
      });
      } finally { releaseFocus(); }
    }
    async work(iframeWindow) {
      let isCurrent = () => true;
      try {
        this.defaultConfig = getConfig();
        if (!this.defaultConfig.autoAnswer) {
          this.askStore.log("自动答题已关闭，等待手动处理", "info");
          return false;
        }
        const quizDoc = iframeWindow.document;
        isCurrent = () => iframeWindow.document === quizDoc && (!iframeWindow.frameElement || iframeWindow.frameElement.isConnected);
        let parentText = "";
        try { parentText = iframeWindow.parent?.document?.body?.innerText || ""; } catch (_) {}
        const totalText = [quizDoc.body?.innerText, parentText].filter(Boolean).join(" ");
        const expected = Number(totalText.match(/题量\s*[：:]\s*(\d+)/)?.[1] || 0);
        // Allow dynamically rendered questions time to reach the page's displayed total.
        let nodes = quizDoc.querySelectorAll(".TiMu");
        let stable = 0;
        let lastCount = -1;
        for (let attempt = 0; attempt < 20; attempt++) {
          if (nodes.length && (expected ? nodes.length === expected : stable >= 4)) break;
          await sleep(0.25);
          nodes = quizDoc.querySelectorAll(".TiMu");
          stable = nodes.length === lastCount ? stable + 1 : 0;
          lastCount = nodes.length;
        }
        if (!nodes.length) throw new Error("未找到章节测验题目");
        if (!isCurrent()) return false;
        if (expected && expected !== nodes.length) {
          throw new Error(`页面标明 ${expected} 题，但当前只加载了 ${nodes.length} 题`);
        }
        await decode(iframeWindow);
        if (!isCurrent()) return false;
        const questions = Array.from(nodes, (node, index) => {
          try { return getQuestion("1", node); }
          catch (error) { throw new Error(`第 ${index + 1} 题解析失败：${error.message}`); }
        });
        this.askStore.reset();
        this.askStore.count = questions.length;
        this.askStore.task.name = "章节测验";
        this.askStore.task.work.questionList = questions.map((question, index) => ({...question, dom: nodes[index]}));
        const entries = this.askStore.task.work.questionList;
        const pageCurrent = isCurrent;
        isCurrent = () => pageCurrent() && this.askStore.task.work.questionList === entries;
        const filled = await this.answerQueue(questions, nodes, iframeWindow, entries, isCurrent);
        if (!isCurrent()) return false;
        if (filled === null) throw new Error('答题区已刷新，已停止提交，请检查当前测验');
        const status = `已填写 ${filled}/${questions.length} 题`;
        if (!this.defaultConfig.autoSubmit) {
          this.askStore.task.status = `${status}，等待手动检查提交`;
          this.askStore.log(this.askStore.task.status, "success");
          return false;
        }
        // Never submit a partially recognized or partially filled quiz.
        if (filled !== questions.length) {
          this.askStore.task.status = `${status}，已阻止自动提交`;
          this.askStore.log(this.askStore.task.status, "error");
          return false;
        }
        this.askStore.log(status + '，准备提交章节测验', 'info');
        iframeWindow.btnBlueSubmit();
        await sleep(3);
        if (!isCurrent()) return false;
        iframeWindow.submitCheckTimes();
        this.askStore.task.status = `${status}，已发出提交请求`;
        this.askStore.log(this.askStore.task.status, "success");
        return true;
      } catch (error) {
        if (!isCurrent()) return false;
        const message = `章节测验已停止：${error.message || error}`;
        this.askStore.task.status = message;
        this.askStore.log(message, "error");
        console.error(message, error);
        return false;
      }
    }
    async answerQueue(questions, nodes, win, entries, current) {
      const seen = new Set();
      let filled = 0;
      const active = () => current() && Array.prototype.every.call(nodes, node => node.isConnected !== false);
      const receive = ({ index, answer, error }) => {
        if (!Number.isInteger(index) || index < 0 || index >= questions.length || seen.has(index))
          throw new Error('后端返回的题号重复或无效');
        seen.add(index);
        if (!active()) return;
        this.askStore.task.status = `已收到第${index + 1}/${questions.length}题目`;
        this.askStore.log(this.askStore.task.status, 'info');
        if (seen.size === questions.length) {
          this.askStore.task.status = `已收到全部${seen.size}/${questions.length}道题目`;
          this.askStore.log(this.askStore.task.status, 'info');
        }
        this.askStore.task.work.inx = index;
        const entry = entries[index];
        if (error || !Array.isArray(answer) || !answer.some(x => String(x ?? '').trim())) {
          entry.status = 'danger';
          entry.answer = '查询失败：' + (error || '未返回答案');
          this.askStore.log('第 ' + (index + 1) + ' 题' + entry.answer, 'error');
          return;
        }
        const result = fillAnswer([{ form: '本地 JS 后端', answer }], questions[index], nodes[index], win);
        entry.status = result ? 'primary' : 'danger';
        entry.answer = result || '已获取答案，但填写验证失败：' + answer.join('，');
        if (result) filled++;
      };
      if (questions.length === 1) {
        const answers = await getAnswers(questions[0]);
        receive({ index: 0, answer: answers[0].answer });
      } else {
        await this.streamAnswers(questions, receive, active, seen);
      }
      if (!active()) return null;
      if (seen.size !== questions.length) throw new Error('批量响应不完整，已停止自动提交');
      return filled;
    }
    async streamAnswers(questions, receive, active, seen) {
      const { backendUrl, allQuestionsAtOnce, answerConcurrency } = this.defaultConfig;
      const url = new URL(backendUrl);
      url.pathname = url.pathname.replace(/\/+$/, '') + '/batch';
      const concurrency = allQuestionsAtOnce === false ? answerConcurrency : questions.length;
      const data = JSON.stringify({
        concurrency,
        questions: questions.map(({ question, options, type, questionData }) => ({
          question, options, type,
          questionData: ['2', '填空题'].includes(String(type)) ? questionData : undefined
        }))
      });
      let pending = '', stopped = false;
      function parse(text) {
        const lines = (pending + text).split('\n');
        pending = lines.pop();
        for (const line of lines) if (line.trim()) receive(JSON.parse(line));
      }
      const timeout = 45000 * Math.ceil(questions.length / concurrency);
      let timer;
      await new Promise((resolve, reject) => {
        // Some userscript managers ignore the request timeout in stream mode.
        timer = setTimeout(() => {
          const missing = questions.flatMap((_, i) => seen.has(i) ? [] : [i + 1]);
          reject(new Error('等待答案超时，未收到第 ' + missing.join('、') + ' 题'));
        }, timeout);
        let streaming = false;
        const httpError = status => new Error(status === 404 ? '请重启新版 JS 后端以支持整页答题' :
          '批量答题 HTTP ' + status);
        async function read(stream) {
          const reader = stream.getReader();
          const decoder = new TextDecoder();
          try {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              if (stopped || !active()) { reader.cancel().catch(() => {}); return; }
              parse(decoder.decode(value, { stream: true }));
              // A complete set of validated question IDs is sufficient even if
              // the userscript bridge never delivers the stream's EOF.
              if (seen.size === questions.length) return;
            }
            parse(decoder.decode() + '\n');
          } finally {
            reader.releaseLock();
          }
        }
        GM_xmlhttpRequest({
          method: 'POST', url: url.href, headers: { 'Content-Type': 'application/json' },
          data, responseType: 'stream', timeout,
          onloadstart: res => {
            if (stopped || !res.response?.getReader) return;
            streaming = true;
            if (res.status && res.status !== 200) return reject(httpError(res.status));
            read(res.response).then(resolve, reject);
          },
          onload: res => {
            if (stopped || streaming) return;
            if (res.status !== 200) return reject(httpError(res.status));
            if (res.response?.getReader) return read(res.response).then(resolve, reject);
            try {
              parse((res.responseText || res.response || '') + '\n');
              resolve();
            } catch (error) { reject(error); }
          },
          onerror: () => reject(new Error('无法连接批量答题后端')),
          onabort: () => reject(new Error('批量答题已取消')),
          ontimeout: () => reject(new Error('批量答题超时'))
        });
      }).finally(() => {
        stopped = true;
        clearTimeout(timer);
      });
    }
    homework() {
      this.defaultConfig = getConfig();
      if (!this.defaultConfig.autoAnswer) return Promise.resolve();
      const doc = _unsafeWindow.document;
      const nodes = doc.querySelectorAll('.questionLi');
      if (!nodes.length) return Promise.resolve();
      const questions = Array.from(nodes, node => getQuestion("2", node));
      const store = this.askStore;
      store.reset();
      store.count = questions.length;
      store.task.name = "作业";
      store.task.work.questionList = questions.map((question, i) => ({...question, dom: nodes[i]}));
      const entries = store.task.work.questionList;
      const current = () => _unsafeWindow.document === doc && store.task.work.questionList === entries;
      return this.answerQueue(questions, nodes, _unsafeWindow, entries, current).then(filled => {
        if (current() && filled !== null) store.task.status = '已填写 ' + filled + '/' + questions.length + ' 题，等待手动检查提交';
      }).catch(error => {
        if (current()) store.log('作业已停止：' + error.message, 'error');
      });
    }
    async exam() {
      if (!getConfig().autoAnswer) return;
      const store = this.askStore;
      store.reset();
      store.count = 1;
      store.task.name = "考试";
      let item;
      try {
        const doc = _unsafeWindow.document;
        const root = doc.querySelector('.mark_table');
        const { rows, data } = readExam(root);
        const title = root.querySelector('.mark_name');
        const initialTitle = title.textContent;
        const initialOptions = rows.map(row => row.textContent);
        const initialSelection = rows.map(examSelected);
        const current = () => doc.querySelector('.mark_table') === root &&
          root.querySelector('.mark_name') === title && title.textContent === initialTitle &&
          rows.every((row, i) => root.contains(row) && row.textContent === initialOptions[i]);
        store.insert(data);
        store.task.work.inx = 0;
        item = store.get(0);
        const replies = await getAnswers(data);
        item.allAnswer = replies;
        if (!current() || rows.some((row, i) => examSelected(row) !== initialSelection[i]))
          throw new Error('等待答案时题目或选项已变化，请手动检查');
        let verified = () => true;
        if (['0','1','3'].includes(data.type)) {
          verified = await fillExamChoices(rows, data, replies[0].answer, current);
        } else if (!fillAnswer(replies, data, root, _unsafeWindow)) {
          throw new Error('已有答案，未能填写当前题型');
        }
        item.status = 'primary';
        item.answer = replies[0].answer;
        if (!this.defaultConfig.autoExam) {
          store.task.status = '已填写，等待手动切换';
          return;
        }
        await sleep(this.defaultConfig.answerInterval);
        if (!current() || !verified()) {
          store.task.status = '题目或选项已变化，已停止自动切换';
          return;
        }
        const next = Array.from(doc.querySelectorAll('.nextDiv .jb_btn'))
          .find(el => el.textContent.trim() === '下一题' && el.getClientRects().length);
        if (next) next.click();
        else store.task.status = '未找到下一题，请自行检查后提交';
      } catch (error) {
        const message = error.message || String(error);
        if (item) {
          item.status = 'danger';
          item.answer = message;
        }
        store.task.status = message;
        store.log(message, 'error');
      }
    }
    pdf(iframeWindow) {
      return new Promise(async (resolve) => {
        const contentWindow = iframeWindow.document.querySelector("#panView").contentWindow;
        contentWindow.scrollTo(0, contentWindow.document.body.scrollHeight), resolve();
      });
    }
    async s(iframeWindow) {
      const questionList = $(iframeWindow.document).find(".TiMu").map(function(index, element) {
        try {
          let questionHtml, questionText, questionType$1, questionAnswer, questionOption = [], questionAnalysis = "";
          switch (questionHtml = $(element).find(".Zy_TItle .clearfix"), questionText = removeHtml(questionHtml[0].innerHTML), questionType$1 = questionText.match(/^\【(.+?)\】/)[1], questionText = questionText.replace(questionText.match(/^\【(.+?)\】/)[0], ""), questionType$1) {
            case "单选题":
            case "多选题":
              return questionOption = $(element).find("ul>li").map(function(inx, item) {
                return removeHtml($(item).find("a").html());
              }).get(), null;
            case "判断题":
              if (questionAnalysis = removeHtml($(element).find(".Py_addpy:eq(0)").html() || ""), element.innerHTML.includes("正确答案"))
                questionAnswer = removeHtml($(element).find(".Py_answer.clearfix>span").html());
              else {
                const match = $(element).find(".Py_answer.clearfix").html().match(/^(.*?)(?=<i class="fr (dui|cuo)"><\/i>)/s), result = match ? match[1] : "";
                questionAnswer = removeHtml(result);
              }
              if (questionAnswer.includes("正确答案"))
                questionAnswer = questionAnswer.replace("正确答案：", "").trim();
              else if ($(element).find(".fr.dui").length > 0)
                questionAnswer = questionAnswer.replace("我的答案：", "").trim();
              else {
                if (!questionAnswer.replace("我的答案：", "").trim().includes("√") && !questionAnswer.replace("我的答案：", "").trim().includes("×"))
                  return null;
                questionAnswer = "√" == questionAnswer.replace("我的答案：", "").trim() ? "×" : "√";
              }
              break;
            case "填空题":
              if (questionAnswer = $("span.font14", $(element)).map(function(inx, item) {
                return removeHtml($(item).html()).replace(/^第.空：/, "").trim();
              }).get(), 0 == questionAnswer.length) {
                if (questionAnswer = $(element).find(".Py_answer.clearfix>div>div[class='font14']"), !(questionAnswer.length = $(element).find(".Py_answer.clearfix>div>div[class='font14']>>.fr.dui").length))
                  return null;
                questionAnswer = questionAnswer.map(function(inx, item) {
                  return removeHtml($(item).html()).replace(/^第.空：/, "").trim();
                }).get();
              }
              break;
            default:
              return null;
          }
          return { question: questionText, options: questionOption, type: questionType[questionType$1], answer: questionAnswer };
        } catch {
          return null;
        }
      }).get();
      await this.ServerApi.s(questionList, iframeWindow.location.href);
    }
  }
  const pinia = pinia$1.createPinia(), app = vue.createApp(App).use(ElementPlus).use(pinia), _self = _unsafeWindow, top = _self.top, formStore = useformStore();
  var iframeCom = null;
  switch (app.mount((() => {
    try {
      const div = top.document.createElement("div");
      return div.id = "cccxapp", top.document.getElementById(div.id) ? div : (top.document.body.append(div), div);
    } catch (e) {
      log(e, "error");
    }
  })()), (() => {
    document.body.oncopy = null, document.body.oncut = null, document.body.onpaste = null, document.body.onselectstart = null, document.body.ondragstart = null;
    const style = document.createElement("style");
    style.innerHTML = "\n       * {\n           -webkit-user-select: auto !important;\n           -moz-user-select: auto !important;\n           -o-user-select: auto !important;\n           user-select: auto !important;\n       }\n   ", document.head.appendChild(style);
  })(), _self.location.pathname) {
    case "/work/doHomeWorkNew":
    case "/mooc-ans/work/doHomeWorkNew":
    case "/mooc2-ans/work/doHomeWorkNew":
      if (location.href.includes("mooc2=1")) {
        location.href = location.href.replace(/&mooc2=1/g, "");
      } else {
        const cxModelWork = new Cx();
        cxModelWork.askStore.log("脚本初始化成功！检测到章节测验/作业", "success");
        await(cxModelWork.homework());
      }
      break;
    case "/mycourse/studentstudy":
    case "/mooc-ans/mycourse/studentstudy":
    case "/mooc2-ans/mycourse/studentstudy":
      if (!_self.location.href.match(/mooc2=1/)) {
        ElementPlus.ElNotification({ title: "Auto Ask", message: "暂不支持旧版章节，尝试切换至新版", type: "error" }), _self.location.href = _self.location.href + "&mooc2=1";
        break;
      }
      const cxModel = new Cx();
      cxModel.askStore.log("脚本初始化成功！", "success");
      const startWork = async () => {
        var _a, _b, _c, _d, _e;
        await waitElementLoaded(_self, "#iframe");
        const cardsIframe = _self.document.querySelector("#iframe");
        await waitIframeLoaded(cardsIframe);
        const _self1 = cardsIframe.contentWindow;
        const courseDoc = _self1.document;
        top.scroll2Job();
        const includeOptional = getConfig().videoMax && getConfig().autoVideo;
        const jobList = Array.from(courseDoc.querySelectorAll(includeOptional
          ? '.ans-job-icon, iframe[src*="/ananas/modules/video/index.html"]' : '.ans-job-icon'))
          .filter(el => el.tagName !== 'IFRAME' || !(el.closest('.ans-attach-ct') || el.parentElement)?.querySelector('.ans-job-icon'));
        for (let i = 0; i < jobList.length; i++) {
          if (cardsIframe.contentDocument !== courseDoc) return;
          const item = jobList[i];
          if (item.tagName === 'IFRAME') {
            if (!getConfig().videoMax || !getConfig().autoVideo || !item.isConnected) continue;
            try {
              await waitIframeLoaded(item);
              if (!await cxModel.video(item.contentWindow, { optional: true })) return;
            } catch (error) { cxModel.askStore.log('非任务点视频加载失败：' + error.message, 'warning'); }
            continue;
          }
          if ((_a = item.parentElement) == null ? void 0 : _a.classList.contains("ans-job-finished")) {
            const iframe = (_b = item.parentElement) == null ? void 0 : _b.querySelector("iframe");
            if (iframe == null ? void 0 : iframe.src.match(/\/ananas\/modules\/work\/index.html/)) {
              await waitIframeLoaded(iframe), JSON.parse(iframe.getAttribute("data"));
              const workIframe = (_c = iframe.contentWindow) == null ? void 0 : _c.document.querySelector("iframe");
              workIframe && (await waitIframeLoaded(workIframe), cxModel.s(workIframe.contentWindow));
            }
            console.log(iframe.src, "已完成"), cxModel.askStore.log("已完成的任务点,跳过");
          } else {
          const iframe = (_d = item.parentElement) == null ? void 0 : _d.querySelector("iframe");
          if (!iframe) {
            cxModel.askStore.log("未找到iframe，跳过任务点", "warning");
            continue;
          }

          // 增加try-catch以捕获跨域等错误
          try {
            await waitIframeLoaded(iframe);
            const otherInfo = JSON.parse(iframe.getAttribute("data"));

            if (cxModel.askStore.log(`正在完成任务:${otherInfo.name || otherInfo.title}`), iframe == null ? void 0 : iframe.src.match(/\/ananas\/modules\/video\/index\.html/)) {
              if (!getConfig().autoVideo) {
                cxModel.askStore.log("视频任务已跳过", "success");
                continue;
              }
              const job = { icon: item };
              if (!await cxModel.video(iframe.contentWindow, job)) return;
              if (cardsIframe.contentDocument !== courseDoc) return;
              const confirmed = job.passed || item.classList.contains("ans-job-finished") || item.parentElement?.classList.contains("ans-job-finished");
              cxModel.askStore.task.status = confirmed ? "视频任务已确认完成" : "本地播放结束，页面尚未确认完成";
              cxModel.askStore.log(cxModel.askStore.task.status, confirmed ? "success" : "warning");
            } else if (iframe == null ? void 0 : iframe.src.match(/\/ananas\/modules\/work\/index.html/)) {
              cxModel.askStore.log("即将开始做作业", "info");
              const workIframe = (_e = iframe.contentWindow) == null ? void 0 : _e.document.querySelector("iframe");
              if (workIframe) {
                await waitIframeLoaded(workIframe);
                const quizDone = await cxModel.work(workIframe.contentWindow);
                if (cardsIframe.contentDocument !== courseDoc) return;
                if (!quizDone && !item.parentElement?.classList.contains("ans-job-finished")) {
                  cxModel.askStore.log("测验尚未确认完成，暂停切换章节", "warning");
                  return;
                }
              }
            } else if (iframe == null ? void 0 : iframe.src.match(/\/ananas\/modules\/audio\/index.html/)) {
              if (log("音频", "error"), !getConfig().autoVideo) {
                cxModel.askStore.log("音频任务已跳过", "success");
                continue;
              }
              iframe && (await waitIframeLoaded(iframe), await cxModel.audio(iframe.contentWindow), cxModel.askStore.log("音频任务已完成", "success"));
            } else
              (iframe == null ? void 0 : iframe.src.match(/\/ananas\/modules\/pdf\/index.html/)) ? (log("文档", "error"), iframe && (await waitIframeLoaded(iframe), await cxModel.pdf(iframe.contentWindow), cxModel.askStore.log("pdf任务已完成", "success"))) : (console.log(iframe == null ? void 0 : iframe.src, "未知"), cxModel.askStore.log("未知任务跳过", "success"));
          } catch (e) {
            console.error("处理任务点时发生错误:", {
              error: e.message,
              stack: e.stack,
              iframeSrc: iframe ? iframe.src : 'N/A'
            });
            cxModel.askStore.log("处理当前任务点失败，已跳过", "error");
          }
          }
        }
        // 等待配置的间隔时间
        await sleep(getConfig().interval);

        if (cardsIframe.contentDocument !== courseDoc) return;
        // 检查是否开启自动切换
        if (!getConfig().autoJump) {
          cxModel.askStore.log("任务点已遍历，未开启自动切换", "warning");
          cxModel.askStore.msg("由于未开启自动切换,请手动切换");
        } else {
          // 开启了自动切换
          const available = el => el.getClientRects().length && !el.disabled && el.getAttribute('aria-disabled') !== 'true';
          const nextButton = Array.from(top.document.querySelectorAll('.nextChapter')).find(available)
            || Array.from(top.document.querySelectorAll('button, a, [role="button"], input[type="button"]'))
              .find(el => (el.textContent || el.value || '').replace(/\s/g, '') === '下一节' && available(el));
          if (nextButton) {
            cxModel.askStore.log("准备自动切换到下一章节", "info");
            nextButton.click();
          } else {
            cxModel.askStore.log("未找到下一章节按钮，可能已是最后一章", "warning");
          }
        }
      };
      let chapterRunning = false;
      setInterval(async () => {
        if (chapterRunning) return;
        chapterRunning = true;
        try {
          const cardsIframe = _self.document.querySelector("#iframe");
          if (!cardsIframe?.contentDocument || cardsIframe.contentDocument.readyState !== "complete") return;
          const currentUrl = cardsIframe.contentWindow.location.href;
          if (currentUrl === "about:blank" || iframeCom === currentUrl) return;
          iframeCom = currentUrl;
          cxModel.askStore.reset();
          await startWork();
        } catch (error) {
          cxModel.askStore.log(`任务启动失败：${error.message}`, "error");
        } finally {
          chapterRunning = false;
        }
      }, 2e3);
      break;
    case "/mooc2-ans/mycourse/stu":
    case "/mooc-ans/mycourse/stu":
    case "/mycourse/stu":
      ElementPlus.ElNotification({ title: "Auto Ask", message: "此页面无任务，请自行进入章节页面", type: "error" });
      break;
    case "/work/selectWorkQuestionYiPiYue":
    case "/knowledge/cards":
      break;
    case "/mooc2/work/dowork":
    case "/mooc-ans/mooc2/work/dowork":
    case "/mooc2-ans/mooc2/work/dowork":
      const cxModel1 = new Cx();
      cxModel1.askStore.log("脚本初始化成功！", "success"), await( cxModel1.homework());
      break;
    case "/exam-ans/exam/test/reVersionTestStartNew":
      const cxModel2 = new Cx();
      cxModel2.askStore.log("脚本初始化成功！", "success");
      await cxModel2.exam();
  }

})(Vue, Pinia, ElementPlus, md5, $);








})();
