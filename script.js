const amount = document.getElementById('amount');
const form = document.querySelector('form');
const currency = document.getElementById('currency');
const footer = document.querySelector('main footer');
const description = document.getElementById('description');
const result = document.getElementById('result');


const USD = 4.87;
const EUR = 5.25;
const GBP = 6.12;

// Sempre que o usuário digitar no input, vamos limpar caracteres não numéricos
amount.addEventListener('input', function () {
  // Regex que encontra tudo que NÃO for dígito (letras, espaços, pontos, vírgulas, símbolos, etc.)
  const hasCharacters = /\D+/g;

  // Substitui qualquer coisa que não seja número por vazio
  // Resultado: o campo aceita apenas números inteiros
  amount.value = amount.value.replace(hasCharacters, '');
});

// Quando o formulário for enviado (ex.: clicar no botão de converter)
form.onsubmit = function (event) {
  // Evita recarregar a página
  event.preventDefault();

  // Decide qual cotação usar com base na moeda selecionada
  switch (currency.value) {
    case 'USD':
      // Chama função passando: valor digitado, cotação do USD e símbolo
      convertCurrency(amount.value, USD, "US$");
      break;

    case 'EUR':
      convertCurrency(amount.value, EUR, "€");
      break;

    case 'GBP':
      convertCurrency(amount.value, GBP, "£");
      break;
  }
};

// Função responsável por lidar com a conversão / exibição do resultado
function convertCurrency(amount, price, symbol) {
  try {
    // Mostra a cotação no texto (ex.: "US$ 1 = R$ 4,87")
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`;

    // formata o resultado da conversão e exibe na tela
    let total = amount * price;
    result.textContent = formatCurrencyBRL(total).replace("R$", "Reais");

    // Adiciona classe CSS para exibir a área de resultado
    footer.classList.add("show-result");
  } catch (error) {
    // Se der erro, remove a classe (esconde resultado)
    footer.classList.remove("show-result");

    // Loga o erro no console
    console.log(error);

    // Mensagem para o usuário
    alert("An error occurred while converting the currency. Please try again.");
  }
}

// Formata um número como moeda brasileira (BRL)
function formatCurrencyBRL(value) {
  return Number(value).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}