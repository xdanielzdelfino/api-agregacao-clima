function formatarNomeCidade(nome) {
  return nome
    .toLowerCase()
    .split(' ')
    .map((parte) => parte.charAt(0).toUpperCase() + parte.slice(1))
    .join(' ');
}

function escolherCidade(cidades, nomeInformado) {
  const termo = nomeInformado.trim().toLowerCase();
  const correspondenciaExata = cidades.find(
    (cidade) => cidade.nome.toLowerCase() === termo
  );

  return correspondenciaExata || cidades[0];
}

function timestampIso() {
  return new Date().toISOString();
}

module.exports = {
  formatarNomeCidade,
  escolherCidade,
  timestampIso,
};
