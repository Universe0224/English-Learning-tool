// Qoder Sites 函数：DeepSeek 代理
// 密钥仅从环境变量 DEEPSEEK_API_KEY 读取，仓库与前端均不含明文 Key
export default async function handler(req) {
  const cors = {
    'Access-Control-Allow-Origin': req.headers.get('origin') || '*',
    'Access-Control-Allow-Headers': 'content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
  };
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  if (req.method !== 'POST') return new Response(JSON.stringify({ ok: false, message: 'POST only' }), { status: 405, headers: cors });

  function envKey() {
    try { if (typeof Deno !== 'undefined' && Deno.env && Deno.env.get) return Deno.env.get('DEEPSEEK_API_KEY') || ''; } catch (e) {}
    try { if (typeof process !== 'undefined' && process.env) return process.env.DEEPSEEK_API_KEY || ''; } catch (e) {}
    return '';
  }
  const key = envKey() || globalThis.DEEPSEEK_API_KEY || '';
  if (!key) return new Response(JSON.stringify({ ok: false, message: '未配置 DEEPSEEK_API_KEY' }), { status: 500, headers: cors });

  let body;
  try { body = await req.json(); } catch (e) { return new Response(JSON.stringify({ ok: false, message: 'bad json' }), { status: 400, headers: cors }); }

  const MODEL_OK = ['deepseek-flash', 'deepseek-v4-pro'];
  const payload = {
    model: MODEL_OK.indexOf(body.model) >= 0 ? body.model : 'deepseek-flash',
    messages: body.messages || [],
    temperature: typeof body.temperature === 'number' ? body.temperature : 0.6,
    max_tokens: Math.min(Number(body.max_tokens) || 1200, 2000),
    stream: false
  };

  try {
    const r = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
      body: JSON.stringify(payload)
    });
    return new Response(await r.text(), { status: r.status, headers: cors });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, message: String(e && e.message || e) }), { status: 502, headers: cors });
  }
}
