// Função que percorre todos os campos e transforma "" em null
const sanitizeDados = (dados) => {
  const dadosSanitizados = {};
  for (const chave in dados) {
    if (Object.prototype.hasOwnProperty.call(dados, chave)) {
      dadosSanitizados[chave] = (dados[chave] === '' || dados[chave] === undefined) ? null : dados[chave];
    }
  }
  return dadosSanitizados;
};

module.exports = sanitizeDados;