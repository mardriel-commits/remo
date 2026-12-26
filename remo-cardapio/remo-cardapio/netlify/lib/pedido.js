// Recalcula o pedido no servidor a partir do cardápio oficial (menu-data.js).
// Assim ninguém consegue alterar preços no navegador antes de pagar.
import MENU from '../../public/menu-data.js';

const ITEMS = {};
for (const c of MENU.cats) for (const it of c.items) ITEMS[it.id] = it;

export class PedidoInvalido extends Error {}

const fail = (msg) => { throw new PedidoInvalido(msg); };
const round = (v) => Math.round(v * 100) / 100;

export function calcularPedido(body) {
  if (!body || !Array.isArray(body.lines) || !body.lines.length) fail('Carrinho vazio.');
  if (body.lines.length > 60) fail('Pedido grande demais.');

  const items = [];
  for (const l of body.lines) {
    const it = ITEMS[l && l.id];
    if (!it) fail('Produto não encontrado.');
    const qty = Number(l.qty);
    if (!Number.isInteger(qty) || qty < 1 || qty > 50) fail('Quantidade inválida.');

    let price = it.p;
    let title = it.n;
    if (it.sz) {
      const s = it.sz[Number(l.size)];
      if (!s || !Number.isInteger(Number(l.size))) fail(`Tamanho inválido em ${it.n}.`);
      price = s.p;
      title += ` · ${s.n}`;
    }
    if ((it.sz || it.trio) && !MENU.chips.includes(l.chips)) fail(`Escolha os chips de ${it.n}.`);
    if (it.opt === 'prot' && !MENU.prots.includes(l.prot)) fail(`Escolha a proteína de ${it.n}.`);
    if (it.opt === 'build') {
      const bp = Array.isArray(l.bprot) ? l.bprot : [];
      const bt = Array.isArray(l.btop) ? l.btop : [];
      if (bp.length < 1 || bp.length > 3 || !bp.every((x) => MENU.prots.includes(x))) fail(`Proteínas inválidas em ${it.n}.`);
      if (bt.length > 4 || !bt.every((x) => MENU.tops.includes(x))) fail(`Acompanhamentos inválidos em ${it.n}.`);
    }
    if (typeof price !== 'number') fail('Preço não encontrado.');
    items.push({ id: it.id, title: title.slice(0, 250), quantity: qty, unit_price: price, currency_id: 'BRL' });
  }

  let frete = 0;
  let freteLabel = '';
  if (body.mode === 'entrega') {
    const b = MENU.bairros.find((x) => x.n === body.bairro);
    if (!b) fail('Bairro não encontrado.');
    if (b.f == null) fail('Frete deste bairro é a consultar: envie o pedido pelo WhatsApp.');
    frete = b.f;
    freteLabel = `Frete (${b.n})`;
  } else if (body.mode !== 'retirada') {
    fail('Escolha entrega ou retirada.');
  }

  const subtotal = round(items.reduce((a, i) => a + i.unit_price * i.quantity, 0));
  if (frete > 0) items.push({ id: 'frete', title: freteLabel, quantity: 1, unit_price: frete, currency_id: 'BRL' });
  return { items, subtotal, frete, total: round(subtotal + frete) };
}

export const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

export const REF_RE = /^R\d{4}-[a-z0-9]{8}$/;
