// ---------------------------
// Módulo Pedido
// ---------------------------
const Pedido = (function() {

  // ---------- SALGADOS ----------
  function getSalgados() {
    return JSON.parse(localStorage.getItem('salgados') || '[]');
  }

  function saveSalgados(arr) {
    localStorage.setItem('salgados', JSON.stringify(arr));
  }

  function addSalgado(nome = "", preco = null) {
    const salgados = getSalgados();
    salgados.push({ nome, preco });
    saveSalgados(salgados);
  }

  // ---------- CARRINHO ----------
  function getCart() {
    return Array.from(document.querySelectorAll('#list input[type=number]'))
      .map(input => ({
        name: input.dataset.name,
        price: parseFloat(input.dataset.price),
        qty: Math.max(0, parseInt(input.value) || 0)
      }))
      .filter(item => item.qty > 0);
  }

  function renderSummary() {
    const items = getCart();
    const summaryEl = document.getElementById('summary');
    if (!items.length) {
      summaryEl.innerText = 'Nenhum item selecionado';
      summaryEl.style.background = document.body.classList.contains('dark') ? "#555" : "#f1f1f1";
      return;
    }

    let text = '';
    let total = 0;
    items.forEach(i => {
      text += `${i.qty} × ${i.name} — R$ ${(i.qty * i.price).toFixed(2)}\n`;
      total += i.qty * i.price;
    });
    text += `\nTotal: R$ ${total.toFixed(2)}`;
    summaryEl.innerText = text;
    summaryEl.style.background = "#e0ffe0";
    setTimeout(() => summaryEl.style.background = document.body.classList.contains('dark') ? "#555" : "#f1f1f1", 300);
  }

  // ---------- QUANTIDADE ----------
  function animateInput(input) {
    input.classList.add('animate');
    setTimeout(() => input.classList.remove('animate'), 150);
  }

  function changeQty(btn, delta) {
    const input = btn.parentElement.querySelector('input');
    let val = Math.max(0, (parseInt(input.value) || 0) + delta);
    input.value = val;
    animateInput(input);
    playClick();
    renderSummary();
  }

  // ---------- TELEFONE ----------
  function isValidPhone(phone) {
    if (!/^\d{10,11}$/.test(phone)) return false;
    const ddd = parseInt(phone.slice(0, 2));
    const validDDD = [11,12,13,14,15,16,17,18,19,21,22,24,27,28,31,32,33,34,35,37,38,
                      41,42,43,44,45,46,47,48,49,51,53,54,55,61,62,63,64,65,66,67,68,
                      69,71,73,74,75,77,79,81,82,83,84,85,86,87,88,89,91,92,93,94,95,
                      96,97,98,99];
    if (!validDDD.includes(ddd)) return false;
    if (phone.length === 11 && phone[2] !== '9') return false;
    return true;
  }

  // ---------- HISTÓRICO ----------
  function getHistory() {
    return JSON.parse(localStorage.getItem('orders') || '[]');
  }

  function saveOrder(orderText) {
    const history = getHistory();
    history.push({ text: orderText, date: new Date().toLocaleString() });
    localStorage.setItem('orders', JSON.stringify(history));
    if (typeof renderRecentOrders === "function") renderRecentOrders();
    if (typeof renderHistory === "function") renderHistory();
  }

  function clearHistory() {
    localStorage.removeItem('orders');
    if (typeof renderRecentOrders === "function") renderRecentOrders();
    if (typeof renderHistory === "function") renderHistory();
  }

  return {
    getSalgados,
    saveSalgados,
    addSalgado,
    getCart,
    renderSummary,
    changeQty,
    isValidPhone,
    getHistory,
    saveOrder,
    clearHistory,
    animateInput
  };
})();

// ---------------------------
// Som de clique global
// ---------------------------
const clickAudio = new Audio("https://freesound.org/data/previews/256/256113_3263906-lq.mp3");
function playClick() {
  clickAudio.currentTime = 0;
  clickAudio.play().catch(() => {});
}
