// =============================================
// public/app.js — JavaScript do Frontend
// =============================================
// Este arquivo roda no BROWSER (não no Node.js).
// Ele se comunica com nossa API Express via fetch().
// =============================================

const statusBadge = document.getElementById('statusBadge');
const totalProductsEl = document.getElementById('totalProducts');
const productsListEl = document.getElementById('productsList');
const addProductForm = document.getElementById('addProductForm');

// ---- Verificar se o servidor está online ----
async function checkServerStatus() {
  try {
    const res = await fetch('/api/health');
    const data = await res.json();
    if (data.status === 'ok') {
      statusBadge.classList.add('online');
      statusBadge.innerHTML = '<span class="status-dot"></span><span>Online ✓</span>';
    }
  } catch (error) {
    statusBadge.innerHTML = '<span class="status-dot"></span><span>Offline ✗</span>';
  }
}

// ---- Renderizar lista de produtos ----
// (será conectado à API real na Etapa 3)
function renderProducts(products) {
  if (!products || products.length === 0) {
    productsListEl.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">📭</span>
        <p>Nenhum produto monitorado ainda.</p>
        <small>Adicione o primeiro produto acima!</small>
      </div>
    `;
    totalProductsEl.textContent = '0';
    return;
  }

  totalProductsEl.textContent = products.length;
  productsListEl.innerHTML = products.map(p => `
    <div class="product-item" id="product-${p.id}">
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-meta">
          <span class="price-current">💰 Atual: ${p.currentPrice ? `R$ ${p.currentPrice.toFixed(2)}` : '—'}</span>
          <span class="price-target">🎯 Alvo: R$ ${p.targetPrice.toFixed(2)}</span>
        </div>
      </div>
      <button class="btn-remove" onclick="removeProduct(${p.id})" title="Remover produto">🗑️</button>
    </div>
  `).join('');
}

// ---- Adicionar produto (será conectado na Etapa 3) ----
addProductForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const url = document.getElementById('productUrl').value;
  const targetPrice = parseFloat(document.getElementById('targetPrice').value);

  // TODO (Etapa 3): Enviar para a API real
  // const res = await fetch('/api/products', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ url, targetPrice })
  // });

  alert(`✅ Na Etapa 3, o produto será adicionado!\nURL: ${url}\nPreço Alvo: R$ ${targetPrice}`);
  addProductForm.reset();
});

// ---- Remover produto (será conectado na Etapa 3) ----
async function removeProduct(id) {
  // TODO (Etapa 3): Chamar DELETE /api/products/:id
  alert(`🗑️ Na Etapa 3, o produto #${id} será removido!`);
}

// ---- Inicialização ----
checkServerStatus();
renderProducts([]); // Começa vazio, na Etapa 3 busca da API
