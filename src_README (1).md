# EA-fitnes

Projeto SaaS de assinatura de suplementos alimentares.

## Sobre o projeto

Plataforma web para venda de suplementos com landing page exclusiva por produto.  
Cada produto possui carrossel de imagens e vídeos, descrição, benefícios e opções de compra avulsa ou assinatura mensal.  
A navegação entre produtos é feita por rotas.

## Estrutura do frontend

```
frontend/
└── src/
    ├── components/
    │    ├── Carousel.jsx
    │    ├── Carousel.module.css
    │    ├── Modal.jsx
    │    └── Modal.module.css
    ├── pages/
    │    ├── ProductPage.jsx
    │    └── ProductPage.module.css
    ├── App.jsx
    └── README.md
```

## Como rodar

1. Instale o Node.js ([https://nodejs.org/](https://nodejs.org/))
2. Crie o projeto React:
    ```bash
    npx create-react-app frontend
    ```
3. Entre na pasta do projeto:
    ```bash
    cd frontend
    ```
4. Instale o React Router:
    ```bash
    npm install react-router-dom
    ```
5. Copie os arquivos fornecidos para suas respectivas pastas em `src`.
6. Execute:
    ```bash
    npm start
    ```
7. O sistema estará disponível em `http://localhost:3000`.

## Funcionalidades

- Landing page de venda para cada produto
- Carrossel de imagens e vídeos do produto
- Modal de confirmação para compra/assinatura
- Benefícios e descrição do produto
- Navegação por rota para cada produto

## Futuro

- Cadastro e listagem dinâmica de produtos
- Integração com backend e banco de dados
- Checkout de compras
- Área do usuário

---

**Colabore!** Sugestões, dúvidas ou contribuições são bem-vindas.
