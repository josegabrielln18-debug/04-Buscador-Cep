const errorMsg = document.getElementById('error-msg');
const resultsContainer = document.getElementById('results-container');

function switchTab(type) {
  errorMsg.textContent = '';
  resultsContainer.innerHTML = '';

  document.getElementById('tab-cep').classList.toggle('active', type === 'cep');
  document.getElementById('tab-address').classList.toggle('active', type === 'address');

  document.getElementById('sec-cep').classList.toggle('hidden', type !== 'cep');
  document.getElementById('sec-address').classList.toggle('hidden', type !== 'address');
}

function displayResults(data) {
  resultsContainer.innerHTML = '';
  const items = Array.isArray(data) ? data : [data];

  if (items.length === 0 || items[0].erro) {
    errorMsg.textContent = 'Nenhum endereço/CEP encontrado.';
    return;
  }

  items.forEach(item => {
    const div = document.createElement('div');
    div.className = 'result-item';
    div.innerHTML = `
      <strong class="cep-highlight">CEP: ${item.cep}</strong>
      <div>${item.logradouro || 'Logradouro não informado'}</div>
      <span>${item.bairro || 'Bairro N/A'} - ${item.localidade}/${item.uf}</span>
    `;
    resultsContainer.appendChild(div);
  });
}

async function searchByCEP() {
  const cep = document.getElementById('cep-input').value.replace(/\D/g, '');
  errorMsg.textContent = '';

  if (cep.length !== 8) {
    errorMsg.textContent = 'Digite um CEP válido com 8 dígitos.';
    return;
  }

  try {
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await res.json();
    displayResults(data);
  } catch (err) {
    errorMsg.textContent = 'Erro ao buscar o CEP.';
  }
}

async function searchByAddress() {
  const uf = document.getElementById('uf-input').value;
  const cidade = document.getElementById('cidade-input').value.trim();
  const rua = document.getElementById('rua-input').value.trim();
  errorMsg.textContent = '';

  if (!uf || cidade.length < 3 || rua.length < 3) {
    errorMsg.textContent = 'Preencha a UF, Cidade e pelo menos 3 letras da rua.';
    return;
  }

  try {
    const res = await fetch(`https://viacep.com.br/ws/${uf}/${encodeURIComponent(cidade)}/${encodeURIComponent(rua)}/json/`);
    const data = await res.json();
    displayResults(data);
  } catch (err) {
    errorMsg.textContent = 'Erro ao buscar pelo endereço.';
  }
}