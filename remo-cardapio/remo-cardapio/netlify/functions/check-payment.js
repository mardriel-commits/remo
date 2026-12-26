// GET /api/check-payment?ref=...&pref=...
// Consulta no Mercado Pago se o pagamento do pedido foi aprovado e se o valor bate.
import { json, REF_RE } from '../lib/pedido.js';

const API = 'https://api.mercadopago.com';

export default async (req) => {
  const token = process.env.MP_ACCESS_TOKEN;
  if (!token) return json({ error: 'Pagamento online ainda não configurado.' }, 500);

  const u = new URL(req.url);
  const ref = u.searchParams.get('ref') || '';
  const prefId = u.searchParams.get('pref') || '';
  if (!REF_RE.test(ref) || !/^[\w-]{6,80}$/.test(prefId)) return json({ error: 'Referência inválida.' }, 400);

  const h = { Authorization: `Bearer ${token}` };

  // Valor esperado = soma dos itens da preferência criada pelo nosso servidor.
  const pr = await fetch(`${API}/checkout/preferences/${encodeURIComponent(prefId)}`, { headers: h });
  if (!pr.ok) return json({ error: 'Pagamento não encontrado.' }, 404);
  const pref = await pr.json();
  if (pref.external_reference !== ref) return json({ error: 'Referência não confere.' }, 400);
  const esperado = Math.round(pref.items.reduce((a, i) => a + i.unit_price * i.quantity, 0) * 100) / 100;

  const sr = await fetch(`${API}/v1/payments/search?external_reference=${encodeURIComponent(ref)}&sort=date_created&criteria=desc`, { headers: h });
  if (!sr.ok) return json({ error: 'Não foi possível consultar o pagamento.' }, 502);
  const pays = (await sr.json()).results || [];

  const ok = pays.find((p) => p.status === 'approved' && p.transaction_amount >= esperado - 0.01);
  if (ok) {
    return json({
      status: 'approved',
      id: String(ok.id),
      amount: ok.transaction_amount,
      method: ok.payment_type_id === 'bank_transfer' || ok.payment_method_id === 'pix' ? 'Pix'
        : ok.payment_type_id === 'debit_card' ? 'Cartão de débito'
        : ok.payment_type_id === 'credit_card' ? 'Cartão de crédito' : 'Mercado Pago',
    });
  }
  if (pays.some((p) => ['pending', 'in_process', 'authorized'].includes(p.status))) return json({ status: 'pending', expected: esperado });
  if (pays.some((p) => ['rejected', 'cancelled'].includes(p.status))) return json({ status: 'rejected', expected: esperado });
  return json({ status: 'none', expected: esperado });
};

export const config = { path: '/api/check-payment' };
