// script.js

// ==============================
// Variáveis Globais
// ==============================
let carrinho = [];
let pontosFidelidade = 0;

// ==============================
// Seleciona todos os botões "Comprar"
// ==============================
const btnsComprar = document.querySelectorAll('.produto-card .comprar');
const carrinhoContador = document.querySelector('.cart');

// ==============================
// Função para atualizar carrinho
// ==============================
function atualizarCarrinho() {
    const totalItens = carrinho.length;
    carrinhoContador.textContent = `Carrinho (${totalItens})`;
}

// ==============================
// Adiciona produto ao carrinho
// ==============================
btnsComprar.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        const produtoCard = btn.parentElement;
        const nomeProduto = produtoCard.querySelector('h3').textContent;
        const precoProduto = produtoCard.querySelector('.preco').textContent;

        carrinho.push({ nome: nomeProduto, preco: precoProduto });

        // Atualiza contador do carrinho
        atualizarCarrinho();

        // Adiciona pontos de fidelidade (1 ponto por R$100)
        const precoNumerico = Number(precoProduto.replace('R$', '').replace('.', '').replace(',', '.'));
        pontosFidelidade += Math.floor(precoNumerico / 100);
        alert(`${nomeProduto} adicionado ao carrinho!\nVocê tem ${pontosFidelidade} pontos de fidelidade.`);
    });
});

// ==============================
// Integração PayPal (Sandbox)
// ==============================

// Crie um container no HTML, ex: <div id="paypal-button-container"></div>
if (document.getElementById('paypal-button-container')) {
    paypal.Buttons({
        createOrder: function(data, actions) {
            // Total do carrinho
            const total = carrinho.reduce((acc, item) => {
                const preco = Number(item.preco.replace('R$', '').replace('.', '').replace(',', '.'));
                return acc + preco;
            }, 0);

            return actions.order.create({
                purchase_units: [{
                    amount: {
                        value: total.toFixed(2) // total em R$
                    }
                }]
            });
        },
        onApprove: function(data, actions) {
            return actions.order.capture().then(function(details) {
                alert(`Compra concluída por ${details.payer.name.given_name}!\nVocê ganhou ${pontosFidelidade} pontos de fidelidade.`);
                // Limpa carrinho após pagamento
                carrinho = [];
                pontosFidelidade = 0;
                atualizarCarrinho();
            });
        }
    }).render('#paypal-button-container');
}

// ==============================
// Observação futura:
// - Chat ao vivo: será carregado aqui
// - Moderação de reviews: será implementada via backend
// ==============================
