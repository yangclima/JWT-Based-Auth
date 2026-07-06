# Auth baseada em JWT

Esse mini projeto é uma simulação do funcionamento e aplicação do JWT para autorização e autenticação, simulando a existência de dois servidores `authServer.js` e `clientServer.js` seguindo o fluxo:

1. O frontend usa as credenciais para fazer um `POST /login` no servidor de autenticação obtendo então dois tokens, um de acesso que é o token que permitirá que ele faça a requisições contra os endpoints mas que tem um tempo de epiração muito curto e um de refresh, que tem a vida mais longa e permitirá que ele gere novos tokens de acesso, esse token de refresh é mantido também numa base de dados do servidor de auth
2. Com os dois tokens, o frontend pode usar o access token para obter os posts do usuário fazendo uma requisição contra `GET /posts` no servidor cliente anexando o header `Authorization: Bearer <ACCESS_JWT>`, o servidor cliente verifica a assinatura do token e se ele for válido e não estiver expirado permite o acesso a rota
3. Caso o token expire, é possível usar o token de refresh no endpoint `POST /token` contra o servidor de autenticação para obter um novo token de acesso válido, o servidor vai verificar se o refresh token está no seu banco de dados e se estiver, permitirá a renovação enviando o novo access token
4. Caso queira se desconectar, o frontend faz um `DELETE /logout` no servidor de autenticação com o token de refresh e o servidor irá remover o refresh token de sua DB, o cliente permance conectado até o token de acesso expirar e então não consegue mais renovar o JWT.
