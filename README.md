# PasswordLab Python

PasswordLab Python é uma aplicação web moderna desenvolvida com Python, Flask, HTML, CSS e JavaScript para gerar senhas seguras de forma rápida, visual e personalizável.

O projeto foi criado com foco em portfólio, mostrando lógica de programação com Python, organização de código, integração entre backend e frontend, manipulação de interface com JavaScript e design responsivo em tema dark.

## Descrição do projeto

O PasswordLab Python permite gerar senhas fortes com diferentes configurações de segurança. O usuário pode escolher o tamanho da senha, selecionar tipos de caracteres, evitar caracteres parecidos, copiar a senha gerada, visualizar a força da senha e acompanhar um histórico local das últimas gerações.

A lógica principal de geração fica separada no arquivo `password_generator.py`, enquanto o Flask é responsável por renderizar a página e processar as requisições enviadas pelo JavaScript.

## Tecnologias utilizadas

- Python
- Flask
- HTML5
- CSS3
- JavaScript
- LocalStorage

## Funcionalidades

- Gerar senhas seguras
- Definir tamanho da senha
- Incluir letras maiúsculas
- Incluir letras minúsculas
- Incluir números
- Incluir símbolos
- Evitar caracteres ambíguos
- Copiar senha para a área de transferência
- Exibir nível de força da senha
- Exibir pontuação de segurança
- Exibir estimativa de entropia
- Exibir recomendações de segurança
- Histórico de senhas geradas no navegador
- Limpar histórico
- Tratamento de erros
- Interface responsiva para computador e celular
- Tema dark moderno
- Layout premium
- Backend Flask integrado ao frontend
- Lógica Python separada em arquivo próprio

## Estrutura de pastas

```text
passwordlab-python/
│
├── app.py
├── password_generator.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── templates/
│   └── index.html
│
└── static/
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

## Como executar o projeto localmente

Clone o repositório:

```bash
git clone https://github.com/seu-usuario/passwordlab-python.git
```

Acesse a pasta do projeto:

```bash
cd passwordlab-python
```

Crie um ambiente virtual:

```bash
python -m venv .venv
```

Ative o ambiente virtual no Windows:

```bash
.\.venv\Scripts\Activate.ps1
```

Se o PowerShell bloquear a ativação, execute:

```bash
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

E tente ativar novamente:

```bash
.\.venv\Scripts\Activate.ps1
```

Instale as dependências:

```bash
python -m pip install -r requirements.txt
```

Execute o projeto:

```bash
python app.py
```

Abra no navegador:

```text
http://127.0.0.1:5000
```

## Como usar

Escolha o tamanho da senha, marque os tipos de caracteres desejados e clique em gerar. O frontend envia as configurações para o Flask, o backend gera a senha com Python e retorna o resultado para a interface.

Após gerar a senha, a aplicação mostra a pontuação de segurança, o nível de força, a estimativa de entropia e recomendações para melhorar a senha. O histórico fica salvo localmente no navegador usando LocalStorage.

## Diferenciais do projeto

- Código organizado por responsabilidade
- Lógica de geração separada do Flask
- Interface moderna em tema dark
- Layout responsivo e agradável
- Geração de senha com biblioteca segura do Python
- Análise visual de força da senha
- Histórico persistente no navegador
- Experiência parecida com uma ferramenta real de segurança
- Projeto simples de executar e fácil de apresentar no GitHub

## Sugestões de melhorias futuras

- Adicionar autenticação de usuário
- Salvar histórico em banco de dados
- Criar opção de frase-senha
- Criar modo claro e modo escuro
- Adicionar testes automatizados
- Fazer deploy online no Render ou PythonAnywhere
- Criar API pública para geração de senhas
- Adicionar exportação do histórico
- Adicionar medidor de vazamento usando API externa
- Adicionar configurações salvas por usuário

## Texto para portfólio

Desenvolvi o PasswordLab Python, uma aplicação web para geração de senhas seguras utilizando Python, Flask, HTML, CSS e JavaScript. O projeto conta com personalização de tamanho, seleção de tipos de caracteres, análise de força, estimativa de entropia, histórico local e interface moderna em tema dark.

O objetivo do projeto foi praticar lógica de programação com Python, integração entre backend e frontend, organização de arquivos e criação de uma experiência visual profissional para portfólio.

## Autor

Desenvolvido por Deyvison Adriel de Oliveira Silva.
