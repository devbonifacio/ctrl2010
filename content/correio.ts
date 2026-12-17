// Os e-mails do jogo. As missões trazem o texto dos seus próprios e-mails (content/missoes/);
// aqui ficam o formato do e-mail e o de boas-vindas, que é do sistema.

export interface Email {
  id: string; // "boas-vindas", "missao:padaria" (pedido) ou "fim:padaria" (agradecimento)
  de: string;
  assunto: string;
  corpo: string[]; // parágrafos. "{nome}" vira o nome do jogador
  missaoId?: string; // e-mails de pedido: qual missão o botão "Aceitar" abre
}

export const ID_BOAS_VINDAS = "boas-vindas";

export const EMAIL_BOAS_VINDAS: Email = {
  id: ID_BOAS_VINDAS,
  de: "Bugue (seu assistente)",
  assunto: "Seu primeiro dia de trabalho!",
  corpo: [
    "Fala, {nome}! Eu sou o Bugue e vou te acompanhar nessa jornada.",
    "Funciona assim: os clientes mandam e-mails aqui no Correio pedindo sites. Pra cada pedido chegar, você precisa ter aprendido o necessário na Escola.exe.",
    "Faz as lições do Módulo 1 com calma. Quando a hora chegar, eu aviso: vai aparecer uma notificação e um número vermelho no ícone do Correio.",
    "Qualquer coisa, clica em mim! :)",
  ],
};
