const scenarios = [
  {
    id: 'CT01_LOGIN_VALIDO',
    title: 'Login com credenciais válidas',
    username: 'tomsmith',
    password: 'SuperSecretPassword!',
    expectedMessage: 'You logged into a secure area!',
    expectedUrlPart: '/secure',
  },
  {
    id: 'CT02_SENHA_INVALIDA',
    title: 'Login com senha inválida',
    username: 'tomsmith',
    password: 'SenhaIncorreta!',
    expectedMessage: 'Your password is invalid!',
    expectedUrlPart: '/login',
  },
  {
    id: 'CT03_USUARIO_INVALIDO',
    title: 'Login com usuário inválido',
    username: 'usuario_inexistente',
    password: 'SuperSecretPassword!',
    expectedMessage: 'Your username is invalid!',
    expectedUrlPart: '/login',
  },
];

module.exports = scenarios;
