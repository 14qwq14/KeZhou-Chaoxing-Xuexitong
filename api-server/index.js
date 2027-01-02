import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const envPath = fileURLToPath(new URL('.env', import.meta.url));
const config = dotenv.config({ path: envPath });
const OPENAI_API_URL = process.env.OPENAI_API_URL?.trim();
const OPENAI_API_KEY = process.env.OPENAI_API_KEY?.trim();
const MODEL = process.env.OPENAI_API_MODEL?.trim();
if (!OPENAI_API_URL || !OPENAI_API_KEY || !MODEL) {
  if (config.error?.code === 'ENOENT') {
    try {
      writeFileSync(envPath, 'PORT=3000\nOPENAI_API_URL=\nOPENAI_API_KEY=\nOPENAI_API_MODEL=\n', { flag: 'wx', mode: 0o600 });
    } catch {
      console.error('无法创建 .env，请检查目录写入权限。');
      process.exit(1);
    }
  }
  console.error('请在 api-server/.env 填写模型服务地址、密钥和模型名称，保存后重新启动。');
  process.exit(2);
}

const app = express();
const portText = process.env.PORT?.trim() || '3000';
if (!/^\d{1,5}$/.test(portText) || Number(portText) > 65535) {
  console.error('PORT 必须是 0 到 65535 的整数，0 表示由系统分配空闲端口。');
  process.exit(1);
}
const preferredPort = Number(portText);

// The userscript connects directly via GM_xmlhttpRequest. Keep bulk requests
// separate from the CORS-enabled single-question endpoints.
app.options('/search/batch', (_, res) => res.sendStatus(204));
app.post('/search/batch', express.json({ limit: '8mb' }), async (req, res) => {
  const { questions, concurrency } = req.body || {};
  if (!req.is('application/json') || !Array.isArray(questions) || !questions.length ||
      questions.some(q => !q || typeof q.question !== 'string' || !q.question.trim()) ||
      (concurrency != null && (!Number.isInteger(concurrency) || concurrency < 1))) {
    return res.status(400).json({ msg: '批量题目或并发数无效' });
  }
  res.set({
    'Content-Type': 'application/x-ndjson; charset=utf-8',
    'Cache-Control': 'no-store, no-transform',
    'X-Accel-Buffering': 'no'
  });
  res.flushHeaders();
  const count = Math.min(concurrency ?? questions.length, questions.length);
  console.log(`[超星学习通AI助手] 收到 ${questions.length} 题，并发数 ${count}`);
  let next = 0;
  async function worker() {
    while (!res.destroyed && next < questions.length) {
      const index = next++;
      const { question, options, type, questionData } = questions[index];
      let result;
      try {
        const answer = await getAnswerForChaoxing(question, options, type, false, questionData);
        result = { index, answer };
        logAnswer(`[超星学习通AI助手] 第 ${index + 1} 题`, answer);
      } catch (error) {
        result = { index, error: error.message || '查询失败' };
      }
      if (!res.destroyed) res.write(JSON.stringify(result) + '\n');
    }
  }
  await Promise.all(Array.from({ length: count }, worker));
  if (!res.destroyed) res.end();
});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==================== 超星学习通接口 ====================
// 格式1: POST /search
// 请求体: { question, options, type, ... }
// 响应: { code: 200, data: { answer: [], num: "", usenum: "" }, msg: "" }
app.post('/search', async (req, res) => {
  try {
    const { question, options, type, questionData, workType } = req.body;
    
    console.log(`[超星学习通AI助手] 收到请求:`, { question, type, options: typeof options });

    // 调用答题逻辑
    const strictExamAnswer = workType === 'ks' && ['0', '1', '3'].includes(String(type));
    const answer = await getAnswerForChaoxing(question, options, type, strictExamAnswer, questionData);
    
    logAnswer('[超星学习通AI助手] 返回答案', answer);

    res.json({
      code: 200,
      msg: '查询成功',
      data: {
        answer: answer,
        strictExamAnswer,
        num: '999',      // 剩余次数
        usenum: '1'      // 已使用次数
      }
    });
  } catch (error) {
    console.error('[超星学习通AI助手] 错误:', error.message);
    console.error(error.stack);
    res.json({
      code: 10003,
      msg: '服务器错误: ' + error.message,
      data: { answer: [], num: '0', usenum: '0' }
    });
  }
});

// ==================== AI答题逻辑 ====================

function logAnswer(label, answer) {
  const text = Array.isArray(answer) ? answer.join('\n') : String(answer ?? '');
  const characters = Array.from(text);
  const preview = characters.slice(0, 200).join('').replace(/\s+/g, ' ');
  console.log(`${label} (${characters.length} 字): ${preview}${characters.length > 200 ? '…（日志预览，接口返回完整答案）' : ''}`);
}

// 调用OpenAI API（带重试机制）
async function callOpenAI(prompt, retries = 3, options = {}) {
  const base = OPENAI_API_URL.replace(/\/+$/, '');
  const endpoint = base.endsWith('/chat/completions') ? base
    : `${base}${base.endsWith('/v1') || base.endsWith('/beta') ? '' : '/v1'}/chat/completions`;
  const deepseek = new URL(endpoint).hostname === 'api.deepseek.com';
  const configuredBudget = Number(process.env.OPENAI_MAX_TOKENS);
  const requestedBudget = Number(options.maxTokens);
  let budget = Number.isInteger(configuredBudget) && configuredBudget >= 256
    ? configuredBudget : Number.isInteger(requestedBudget) && requestedBudget >= 256 ? requestedBudget : 1024;
  budget = Math.min(budget, 8192);
  const deadline = Date.now() + 35000;
  let lastError;
  for (let i = 0; i < retries; i++) {
    let retryable = true;
    try {
      const remaining = deadline - Date.now();
      if (remaining <= 0) throw new Error('模型请求超过 35 秒，请稍后重试');
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${OPENAI_API_KEY}` },
        body: JSON.stringify({
          model: MODEL,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.3,
          max_tokens: budget,
          ...(deepseek ? { thinking: { type: 'disabled' } } : {})
        }),
        signal: AbortSignal.timeout(Math.min(20000, remaining))
      });
      if (!response.ok) {
        retryable = response.status === 429 || response.status >= 500;
        throw new Error(`模型接口 HTTP ${response.status}${response.status === 401 ? '：请检查模型密钥' : response.status === 402 ? '：请检查模型账户余额' : ''}`);
      }
      const data = await response.json();
      const choice = data.choices?.[0];
      const content = typeof choice?.message?.content === 'string' ? choice.message.content.trim() : '';
      if (choice?.finish_reason === 'length') {
        const previous = budget;
        budget = Math.min(budget * 2, 8192);
        throw new Error(`模型输出被截断（max_tokens=${previous}），未得到完整答案`);
      }
      if (!content) throw new Error(`模型返回空答案（finish_reason=${choice?.finish_reason || 'unknown'}）`);
      return content;
    } catch (error) {
      lastError = error.name === 'TimeoutError' ? new Error('模型请求超时，请稍后重试') : error;
      console.error(`模型调用失败 (${i + 1}/${retries}): ${lastError.message}`);
      if (!retryable || i === retries - 1 || deadline - Date.now() <= 1000) throw lastError;
      await new Promise(resolve => setTimeout(resolve, Math.min((i + 1) * 1000, deadline - Date.now())));
    }
  }
  throw lastError || new Error('模型未返回答案');
}

// 超星学习通答题逻辑
async function getAnswerForChaoxing(question, options, type, strict = false, questionData = '') {
  console.log('处理超星题目:', { question, type, options: options ? (typeof options === 'string' ? options.substring(0, 50) + '...' : typeof options) : 'undefined' });
  
  // 类型映射
  const typeMap = {
    '0': '单选题',
    '1': '多选题',
    '2': '填空题',
    '3': '判断题',
    '4': '简答题',
    '5': '名词解释',
    '6': '论述题',
    '单选题': '单选题',
    '多选题': '多选题',
    '填空题': '填空题',
    '判断题': '判断题',
    '简答题': '简答题',
    '名词解释': '名词解释',
    '论述题': '论述题'
  };
  const questionType = typeMap[type] || '单选题';
  // 与前端 setAnswer 的 textarea 数量校验保持一致，避免按题干下划线误拆单空。
  const blankCount = questionType === '填空题' && typeof questionData === 'string'
    ? (questionData.match(/<textarea(?=[\s>])/gi) || []).length : 0;
  const writtenPolicy = getWrittenAnswerPolicy(questionType);
  
  // 解析选项为数组
  let optionsList = [];
  if (options !== undefined && options !== null && options !== '') {
    if (typeof options === 'string') {
      // 尝试按行分割选项
      optionsList = options.split('\n').filter(opt => opt.trim());
    } else if (Array.isArray(options)) {
      optionsList = options;
    }
  }
  
  // 构造提示词
  let prompt = `请回答以下${questionType}：\n\n${question}\n\n`;
  
  if (optionsList.length > 0) {
    prompt += `选项：\n${optionsList.map((opt, idx) => `${String.fromCharCode(65 + idx)}. ${opt}`).join('\n')}\n\n`;
  }
  
  if (questionType === '单选题') {
    prompt += '请只返回正确答案的选项字母（如：A）';
  } else if (questionType === '多选题') {
    prompt += '请只返回正确答案的选项字母，多个答案用逗号分隔（如：A,B,C）';
  } else if (questionType === '判断题') {
    prompt += '请只返回"对"或"错"';
  } else if (questionType === '填空题') {
    prompt += blankCount > 1
      ? `共有${blankCount}个空，请按顺序只返回含${blankCount}个非空字符串的 JSON 数组，每空一项，不要编号或解释。`
      : '请只返回答案内容，不要有多余的解释';
  } else {
    prompt += writtenPolicy.instruction;
  }
  
  // 调用AI
  const aiAnswer = await callOpenAI(prompt, 3, { maxTokens: writtenPolicy?.maxTokens });

  // Never use fallback answers for exam choices.
  if (strict) {
    if (!aiAnswer) throw new Error('模型未返回答案，已停止自动填写');
    const text = aiAnswer.trim().replace(/[。.!！]$/, '');
    if (questionType === '判断题') {
      if (/^(对|正确|true|√)$/i.test(text)) return ['对'];
      if (/^(错|错误|false|×)$/i.test(text)) return ['错'];
      throw new Error('判断题答案格式不明确');
    }
    if (questionType === '单选题' || questionType === '多选题') {
      const exact = optionsList.filter(option => String(option).trim() === text);
      if (exact.length === 1) return exact;
      if (!/^[A-Z](?:\s*[,，、;；\s]\s*[A-Z])*$/i.test(text)) throw new Error('选择题答案格式不明确');
      const indices = [...new Set(text.toUpperCase().match(/[A-Z]/g).map(letter => letter.charCodeAt(0) - 65))];
      if ((questionType === '单选题' && indices.length !== 1) || indices.some(index => index >= optionsList.length)) throw new Error('答案选项超出范围');
      return indices.map(index => optionsList[index]);
    }
    throw new Error('暂不支持此考试题型');
  }
  
  if (!aiAnswer) {
    // AI调用失败，返回默认答案
    if (questionType === '判断题') return ['对'];
    if (questionType === '单选题') return ['A'];
    if (questionType === '多选题') return ['A', 'B'];
    return ['答案'];
  }
  
  // 解析AI返回的答案
  if (questionType === '单选题') {
    // 提取选项字母并转换为选项文本
    const match = aiAnswer.match(/[A-Z]/);
    if (match && optionsList.length > 0) {
      const index = match[0].charCodeAt(0) - 65; // A=0, B=1, C=2...
      if (index >= 0 && index < optionsList.length) {
        return [optionsList[index]];
      }
    }
    // 如果没有选项列表或匹配失败，返回字母
    return match ? [match[0]] : ['A'];
  }
  
  if (questionType === '多选题') {
    // 提取选项字母并转换为选项文本
    const matches = aiAnswer.match(/[A-Z]/g);
    if (matches && matches.length > 0 && optionsList.length > 0) {
      const result = [];
      for (const letter of matches) {
        const index = letter.charCodeAt(0) - 65;
        if (index >= 0 && index < optionsList.length) {
          result.push(optionsList[index]);
        }
      }
      if (result.length > 0) return result;
    }
    // 如果没有选项列表或匹配失败，返回字母
    return matches && matches.length > 0 ? matches : ['A', 'B'];
  }
  
  if (questionType === '判断题') {
    // 判断题返回"对"或"错"
    if (aiAnswer.includes('对') || aiAnswer.includes('正确') || aiAnswer.includes('√') || aiAnswer.toLowerCase().includes('true')) {
      return ['对'];
    }
    return ['错'];
  }
  
  if (questionType === '填空题') {
    return blankCount > 1 ? parseBlankAnswers(aiAnswer, blankCount) : [aiAnswer];
  }
  
  // 简答题、名词解释、论述题等
  return [formatWrittenAnswer(aiAnswer)];
}

function parseBlankAnswers(raw, count) {
  const text = raw.trim().replace(/^```(?:json)?\s*([\s\S]*?)\s*```$/i, '$1');
  const valid = parts => parts.length === count && parts.every(p => typeof p === 'string' && p.trim());
  // 数量不符时保留原始结果，让前端只标记本题失败，继续处理后续题目。
  if (text.startsWith('[')) {
    try {
      const parts = JSON.parse(text);
      return Array.isArray(parts) && valid(parts) ? parts.map(p => p.trim()) : [raw];
    } catch {
      return [raw];
    }
  }
  // 优先用明确的分隔符，保留每一空内部的逗号等标点。
  for (const separator of [/\r?\n/, /[#＃|｜\t]/, /[;；]/, /[、,，]/, /[\r\n#＃|｜\t;；、,，]/]) {
    const parts = text.split(separator).map(p => p.trim().replace(/^第\s*\d+\s*空\s*[:：]\s*/, ''));
    if (valid(parts)) return parts;
  }
  return [raw];
}

function getWrittenAnswerPolicy(type) {
  const policies = {
    '简答题': { maxTokens: 2048, instruction: '请用150～250字简洁回答，通常不超过300字，概括关键观点，按题意给出1～2个例子。' },
    '名词解释': { maxTokens: 1024, instruction: '请用80～150字解释概念，通常不超过200字，说明定义和关键特征。' },
    '论述题': { maxTokens: 4096, instruction: '请用400～600字回答，通常不超过800字，围绕题意说明观点、理由和必要的例子。' },
  };
  const policy = policies[type];
  if (!policy) return null;
  return {
    ...policy,
    instruction: policy.instruction + '如果题目明确要求字数或格式，以题目要求为准。只返回可供参考的答案正文，使用纯文本，不要Markdown标题、加粗、分隔线、寒暄、答题指导或结尾追问。涉及个人经历时使用可供修改的示例，不声称了解用户的真实经历。',
  };
}

function formatWrittenAnswer(answer) {
  return answer.replace(/\r\n?/g, '\n')
    .replace(/^[\t ]*```[^\n]*$/gm, '')
    .replace(/^[\t ]*#{1,6}[\t ]+/gm, '')
    .replace(/^[\t ]*(?:-{3,}|\*{3,}|_{3,})[\t ]*$/gm, '')
    .replace(/^[\t ]*[-*+][\t ]+/gm, '')
    .replace(/\*\*([^*\n]+)\*\*/g, '$1')
    .replace(/__([^_\n]+)__/g, '$1')
    .replace(/`([^`\n]+)`/g, '$1')
    .replace(/\n{3,}/g, '\n\n').trim();
}

function startServer(port) {
  const server = app.listen(port, '127.0.0.1');
  server.once('error', error => {
    if (error.code === 'EADDRINUSE' && port !== 0) {
      // Bind directly to avoid a race between probing and listening.
      const next = port < 65535 && port - preferredPort < 10 ? port + 1 : 0;
      console.warn(`端口 ${port} 已被占用，${next ? '尝试 ' + next : '由系统分配空闲端口'}。`);
      startServer(next);
      return;
    }
    console.error(`本地服务启动失败（端口 ${port}，${error.code}），请检查端口权限或修改 .env 中的 PORT。`);
    process.exitCode = 1;
  });
  server.once('listening', () => {
    const actualPort = server.address().port;
    const url = `http://127.0.0.1:${actualPort}/search`;
    console.log(`学习通后端接口：${url}`);
    if (actualPort !== preferredPort) {
      console.log('请把上面的完整地址填入脚本的“后端接口”，保存后刷新页面。');
    }
    console.log(`模型：${MODEL}`);
  });
}

startServer(preferredPort);
