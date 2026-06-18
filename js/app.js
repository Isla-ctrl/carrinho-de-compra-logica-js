let totalDaCompra = 0;

function adicionar(){
    let produto = document.getElementById('produto').value;
    let quantidade = parseInt(document.getElementById('quantidade').value);
    
    if(quantidade < 1 || quantidade > 100 || isNaN (quantidade)){
        alert('Por favor, digite um valor valido em "QTDE" de 1 a 100');
        return;
    }

    let nomeProduto = produto.split('R$')[0];
    let valorUnitario = parseInt(produto.split('R$')[1]);

    let subtotal = quantidade * valorUnitario;

    totalDaCompra +=subtotal;

    let produtosNoCarrinho = document.getElementById('lista-produtos');
    produtosNoCarrinho.innerHTML += `<section class="carrinho__produtos__produto"> <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul"> R$${subtotal}</span> </section>`;

    let campoTotal = document.getElementById('valor-total');
    campoTotal.textContent = `R$ ${totalDaCompra} `;
    document.getElementById('quantidade').value = 0
}


function limpar(){
    totalDaCompra = 0
    produtosNoCarrinho = document.getElementById('lista-produtos').innerHTML = '<section class="carrinho__produtos__produto"> <span class="texto-azul"></span> <span class="texto-azul"></span> </section>';
    campoTotal = document.getElementById('valor-total').textContent = 'R$ 0';
}