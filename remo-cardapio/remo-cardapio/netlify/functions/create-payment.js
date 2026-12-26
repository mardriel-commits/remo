// POST /api/create-payment
// Recebe o carrinho, recalcula o total e cria um checkout no Mercado Pago (Checkout Pro).
import { calcularPedido, json, PedidoInvalido, REF_RE } from '../lib/pedido.js';

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'Método não permitido.' }, 405);

  const token = process.env.MP_ACCESS_TOKEN;
  if (!token) return json({ error: 'Pagamento online ainda não configurado (falta MP_ACCESS_TOKEN no Netlify).' }, 500);

  let body;
  try { body = await req.json(); } catch { return json({ error: 'Pedido inválido.' }, 400); }

  let pedido;
  try { pedido = calcularPedido(body); } catch (e) {
    if (e instanceof PedidoInvalido) return json({ error: e.message }, 400);
    throw e;
  }

  const ref = REF_RE.test(body.ref || '') ? body.ref : `R${1000 + Math.floor(Math.random() * 9000)}-${crypto.randomUUID().replace(/-/g, '').slice(0, 8)}`;
  const origin = new URL(req.url).origin;

  const preference = {
    items: pedido.items,
    external_reference: ref,
    back_urls: {
      success: `${origin}/?pg=ok`,
      pending: `${origin}/?pg=pendente`,
      failure: `${origin}/?pg=erro`,
    },
    auto_return: 'approved',
    statement_descriptor: 'REMO COCINA',
    payment_methods: {
      excluded_payment_types: [{ id: 'ticket' }, { id: 'atm' }], // sem boleto e lotérica
      installments: 1,
    },
    metadata: { total: pedido.total },
  };

  const r = await fetch('https://api.mercadopago.com/checkout/preferences', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'X-Idempotency-Key': `${ref}-${Date.now()}` },
    body: JSON.stringify(preference),
  });
  if (!r.ok) {
    console.error('Mercado Pago recusou a preferência', r.status, await r.text());
    return json({ error: 'Não foi possível iniciar o pagamento agora.' }, 502);
  }
  const pref = await r.json();
  return json({ ref, prefId: pref.id, url: pref.init_point, total: pedido.total });
};

export const config = { path: '/api/create-payment' };
