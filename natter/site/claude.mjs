// The features that need Claude, paid for by whoever's using the app. Their key goes from their phone straight to Anthropic and nowhere else.
// build.mjs bundles this into claude.js, which is only fetched once somebody has linked an account.
import Anthropic from '@anthropic-ai/sdk';
const MODEL = 'claude-opus-5-6';
const SYSTEM = 'You work inside Natter, an app where people practise speaking a language. Each message tells you your job and the exact JSON to reply with. Reply with that JSON and nothing else.';
const fail = (code, say) => Object.assign(new Error(say || code), { code, ...(say ? { say } : {}) });
function why(e) {
  const t = String(e?.message || '');
  if (e?.code && !(e instanceof Anthropic.APIError)) return e;
  if (e?.status === 402 || /credit balance|billing/i.test(t)) return fail('no_credit', 'Your Claude account is out of credit. Top it up at platform.claude.com, then try again.');
  if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) return fail('not_granted');
  if (/usage limits|spend limit/i.test(t)) return fail('no_credit', 'You\'ve reached the spending limit on your Claude account. You can change it at platform.claude.com.');
  if (e instanceof Anthropic.RateLimitError) return fail('rate_limited');
  if (e instanceof Anthropic.NotFoundError || /data retention/i.test(t)) return fail('no_model', 'Your Claude account can\'t use the model Natter needs. Check it\'s a normal Console account with credit on it.');
  return fail('unavailable');
}
window.NATTER_CLAUDE = (apiKey, baseURL) => {
  const client = new Anthropic({ apiKey, baseURL, dangerouslyAllowBrowser: true, timeout: 90000 });
  return {
    // Free to ask, so it's a good way to tell whether a key works at all.
    check: async () => { try { await client.models.retrieve(MODEL); } catch (e) { throw why(e); } },
    json: async prompt => {
      let m; try {
        m = await client.beta.messages.stream({ model: MODEL, max_tokens: 16000, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default', output_config: { effort: 'low' }, system: SYSTEM, messages: [{ role: 'user', content: prompt }] }).finalMessage();
      } catch (e) { throw why(e); }
      if (m.stop_reason === 'refusal') throw fail('refused', 'Claude didn\'t want to answer that one. Try putting it another way.');
      const t = m.content.filter(b => b.type === 'text').map(b => b.text).join(''); return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1));
    },
  };
};
