// Dados do cardápio: preços, tamanhos e frete.
// Este arquivo é usado pela página E pelo servidor de pagamento (que recalcula o total).
// Para mudar um preço, edite aqui e faça commit no GitHub.
export default {
 chips: ["Tostitos Original", "Tostitos Pimenta Mexicana", "Doritos Tradicional"],
 prots: ["Camarão", "Salmão", "Tilápia"],
 tops: ["Coentro", "Cebolinha", "Tomate", "Cebola roxa", "Gergelim tostado"],
 // f = valor do frete em reais; null = "consultar valor"
 bairros: [
  {"n": "Aruana", "f": 5},
  {"n": "Aeroporto", "f": 7},
  {"n": "Atalaia", "f": 8},
  {"n": "Farolândia", "f": 10},
  {"n": "Augusto Franco", "f": 10},
  {"n": "São Conrado", "f": 10},
  {"n": "Inácio Barbosa", "f": 12},
  {"n": "Coroa do Meio", "f": 12},
  {"n": "Jardins", "f": 13},
  {"n": "Luzia", "f": 13},
  {"n": "Grageru", "f": 14},
  {"n": "Ponto Novo", "f": 15},
  {"n": "Jabotiana", "f": 15},
  {"n": "13 de Julho", "f": 15},
  {"n": "Salgado Filho", "f": 15},
  {"n": "São José", "f": 17},
  {"n": "Siqueira Campos", "f": 18},
  {"n": "Centro", "f": 20},
  {"n": "Outros bairros", "f": null},
 ],
 // sz = tamanhos (n = nome, p = preço, g = gramatura); p = preço único
 cats: [
  {"id": "guacamoles", "t": "Guacamoles", "s": "Guacamole", "sub": "Todos os pratos acompanham chips crocantes à sua escolha: Tostitos Original, Tostitos Pimenta Mexicana ou Doritos Tradicional.", "items": [
   {"id": "remo", "n": "Guacamole Remo", "top": 1, "d": "Guacamole tradicional, coberto com salmão fresco e finalizado com cream cheese.", "sz": [{"n": "Chiquito", "p": 75, "g": "120g de salmão"}, {"n": "Para Dos", "p": 120, "g": "240g de salmão"}, {"n": "La Fiesta", "p": 199, "g": "480g de salmão"}]},
   {"id": "delmar", "n": "Guacamole Del Mar", "d": "Guacamole mesclado com nosso mix especial de frutos do mar: peixe branco, camarão e salmão.", "sz": [{"n": "Chiquito", "p": 65, "g": "120g de proteína"}, {"n": "Para Dos", "p": 110, "g": "240g de proteína"}, {"n": "La Fiesta", "p": 189, "g": "480g de proteína"}]},
   {"id": "miriam", "n": "Guacamole Miriam", "d": "Guacamole mesclado com nosso peixe branco. Impecável!", "sz": [{"n": "Chiquito", "p": 60, "g": "120g de peixe"}, {"n": "Para Dos", "p": 99, "g": "240g de peixe"}, {"n": "La Fiesta", "p": 170, "g": "480g de peixe"}]},
   {"id": "santo", "n": "Santo Guacamole", "d": "O clássico mexicano: abacate cremoso, tomate, cebola, coentro e limão.", "sz": [{"n": "Chiquito", "p": 30, "g": "245g"}, {"n": "Para Dos", "p": 50, "g": "500g"}, {"n": "La Fiesta", "p": 80, "g": "1kg"}]},
   {"id": "mimi", "n": "Guacamole Mimi", "d": "Guacamole + cream cheese + geleia de pimenta. O salgado, o cítrico, o doce, o picante e o cremoso na mesma mordida.", "sz": [{"n": "Chiquito", "p": 40, "g": "245g"}, {"n": "Para Dos", "p": 70, "g": "500g"}, {"n": "La Fiesta", "p": 120, "g": "1kg"}]},
  ]},
  {"id": "ceviches", "t": "Ceviches", "s": "Ceviche", "sub": "Frutos do mar frescos marinados no limão, com o tempero especial da casa. Acompanham chips à sua escolha.", "items": [
   {"id": "sonora", "n": "Ceviche Sonora", "d": "Camarões frescos no limão, cebola roxa, coentro e o tempero especial da casa. Refrescante, cítrico e viciante.", "sz": [{"n": "Chiquito", "p": 55, "g": "120g de camarão"}, {"n": "Para Dos", "p": 89, "g": "240g de camarão"}, {"n": "La Fiesta", "p": 160, "g": "480g de camarão"}]},
   {"id": "cabron", "n": "Ceviche Cabrón", "d": "Tilápia fresca no limão, tomate, cebola roxa, coentro e o tempero especial da casa. O favorito de muitos, bem cabrón!", "sz": [{"n": "Chiquito", "p": 49, "g": "120g de tilápia"}, {"n": "Para Dos", "p": 85, "g": "240g de tilápia"}, {"n": "La Fiesta", "p": 150, "g": "480g de tilápia"}]},
   {"id": "chichen", "n": "Ceviche Chichén Itza", "d": "Salmão fresco no limão, cebola roxa, coentro e o tempero especial da casa. Aquele especial que derrete na boca.", "sz": [{"n": "Chiquito", "p": 59, "g": "120g de salmão"}, {"n": "Para Dos", "p": 99, "g": "240g de salmão"}, {"n": "La Fiesta", "p": 179, "g": "480g de salmão"}]},
   {"id": "chingon", "n": "Ceviche Chingón", "d": "Monte do seu jeito: até 3 proteínas (camarão, salmão ou tilápia, regados ao molho cítrico) e até 4 acompanhamentos.", "sz": [{"n": "Chiquito", "p": 59, "g": "120g de proteína"}, {"n": "Para Dos", "p": 99, "g": "240g de proteína"}, {"n": "La Fiesta", "p": 179, "g": "480g de proteína"}], "opt": "build"},
   {"id": "arretado", "n": "Ceviche Arretado", "d": "Tilápia marinada no limão, cebola, caju e castanhas. Fresco, cítrico, tropical e com a crocância perfeita.", "sz": [{"n": "Chiquito", "p": 59, "g": "120g de proteína"}, {"n": "Para Dos", "p": 99, "g": "240g de proteína"}, {"n": "La Fiesta", "p": 179, "g": "480g de proteína"}]},
   {"id": "caribenho", "n": "Ceviche Caribenho", "d": "Explosão tropical, cremosa e levemente picante: maracujá, manga, banana-da-terra, cebola, limão e coentro em molho cremoso especial.", "sz": [{"n": "Chiquito", "p": 69, "g": "120g de proteína"}, {"n": "Para Dos", "p": 109, "g": "240g de proteína"}, {"n": "La Fiesta", "p": 189, "g": "480g de proteína"}], "opt": "prot"},
  ]},
  {"id": "tropicais", "t": "Ceviches tropicais", "s": "Tropical", "sub": "Toque frutado de manga e kiwi, marinados no limão e na laranja: um contraste refrescante e levemente adocicado.", "items": [
   {"id": "bacalar", "n": "Ceviche Bacalar", "d": "Ceviche tropical de camarão com manga e kiwi, marinados no limão e na laranja.", "sz": [{"n": "Chiquito", "p": 65, "g": ""}, {"n": "Para Dos", "p": 99, "g": ""}, {"n": "La Fiesta", "p": 169, "g": ""}]},
   {"id": "tulum", "n": "Ceviche Tulum", "d": "Ceviche tropical de tilápia com manga e kiwi, marinados no limão e na laranja.", "sz": [{"n": "Chiquito", "p": 59, "g": ""}, {"n": "Para Dos", "p": 95, "g": ""}, {"n": "La Fiesta", "p": 159, "g": ""}]},
   {"id": "cancun", "n": "Ceviche Cancún", "d": "Ceviche tropical de salmão com manga e kiwi, marinados no limão e na laranja.", "sz": [{"n": "Chiquito", "p": 69, "g": ""}, {"n": "Para Dos", "p": 109, "g": ""}, {"n": "La Fiesta", "p": 189, "g": ""}]},
  ]},
  {"id": "trilogia", "t": "La Trilogía", "s": "del Mar", "sub": "Ainda não escolheu? Tranquilo… nós resolvemos para você. 30g de proteína de cada, 90g no total.", "items": [
   {"id": "tri-guac", "n": "Trilogía de Guacamoles", "d": "Guacamole Remo + Santo Guacamole + Guacamole Del Mar.", "trio": ["remo", "santo", "delmar"], "p": 69},
   {"id": "tri-cev", "n": "Trilogía de Ceviches", "d": "Ceviche Chichén Itza + Ceviche Cabrón + Ceviche Bacalar.", "trio": ["chichen", "cabron", "bacalar"], "p": 59},
  ]},
  {"id": "bebidas", "t": "Bebidas", "s": "Bebida", "list": 1, "items": [
   {"id": "coca", "n": "Coca-Cola", "i": "Lata 350ml", "p": 7},
   {"id": "cocaz", "n": "Coca-Cola Zero", "i": "Lata 350ml", "p": 7},
   {"id": "guarana", "n": "Guaraná", "i": "Lata 350ml", "p": 7},
   {"id": "guaranaz", "n": "Guaraná Zero", "i": "Lata 350ml", "p": 7},
   {"id": "fanta", "n": "Fanta Laranja", "i": "Lata 350ml", "p": 7},
   {"id": "agua", "n": "Água com gás", "i": "350ml", "p": 5},
  ]},
  {"id": "extras", "t": "Porções extras", "s": "Acompanhamentos", "list": 1, "sub": "Para turbinar o seu pedido.", "items": [
   {"id": "x-tostitos", "n": "Tostitos", "i": "50g", "p": 7},
   {"id": "x-doritos", "n": "Doritos", "i": "50g", "p": 7},
   {"id": "x-kiwi", "n": "Kiwi", "i": "50g", "p": 7},
   {"id": "x-manga", "n": "Manga", "i": "50g", "p": 5},
   {"id": "x-cream", "n": "Cream cheese", "i": "100g", "p": 10},
   {"id": "x-santo", "n": "Santo Guacamole", "i": "150g", "p": 15},
  ]},
 ]
};
