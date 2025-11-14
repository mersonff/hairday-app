# HairDay - Plataforma de Agendamento

Aplicação de agendamento para salões de beleza desenvolvida com React, TypeScript e Vite.

## Funcionalidades

- ✅ Adicionar agendamentos com data, horário e nome do cliente
- ✅ Remover agendamentos
- ✅ Visualizar agendamentos agrupados por período (Manhã, Tarde e Noite)
- ✅ Interface responsiva baseada no design do Figma
- ✅ Validação de formulários

## Períodos de Atendimento

- **Manhã**: 09h - 12h
- **Tarde**: 13h - 18h
- **Noite**: 19h - 21h

## Tecnologias Utilizadas

- React 18
- TypeScript
- Vite
- CSS3 (sem frameworks CSS)

## Como executar o projeto

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd hairday
```

2. Instale as dependências
```bash
npm install
```

3. Execute o projeto em modo de desenvolvimento
```bash
npm run dev
```

4. Acesse a aplicação em `http://localhost:5173`

## Scripts disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a versão de produção
- `npm run preview` - Visualiza a versão de produção localmente
- `npm run lint` - Executa o linter

## Estrutura do Projeto

```
src/
├── components/
│   ├── AppointmentsList.tsx  # Lista de agendamentos
│   ├── Icons.tsx              # Componentes de ícones SVG
│   └── Sidebar.tsx            # Formulário de agendamento
├── types/
│   └── index.ts               # Tipos TypeScript
├── utils/
│   └── periods.ts             # Utilitários para períodos
├── App.tsx                    # Componente principal
├── App.css                    # Estilos globais
└── main.tsx                   # Entry point
```

## Funcionalidades Implementadas

### Adicionar Agendamento
- Seleção de data através de input tipo date
- Seleção de horário por botões organizados por período
- Campo para nome do cliente
- Validação de campos obrigatórios
- Botão de agendar desabilitado quando campos estão vazios

### Remover Agendamento
- Cada agendamento possui um botão de lixeira
- Remoção instantânea da lista ao clicar

### Agrupamento por Períodos
- Agendamentos separados em três períodos: Manhã, Tarde e Noite
- Ordenação automática por horário dentro de cada período
- Mensagem de estado vazio quando não há agendamentos no período

### Interface
- Design fiel ao layout do Figma
- Cores e tipografia seguindo o design system
- Ícones customizados
- Responsividade para diferentes tamanhos de tela

## ✨ Ajustes Realizados (Baseado no Design do Figma)

Todas as alterações foram feitas para garantir 100% de fidelidade ao design fornecido:

### Melhorias Visuais
- ✅ Ícone dropdown (seta para baixo) nos inputs de data
- ✅ Estilos corretos para estados de botões (disabled, selected, hover)
- ✅ Largura fixa da sidebar (498px)
- ✅ Border-radius correto no logo HairDay
- ✅ Tipografia e pesos de fonte exatos conforme especificação
- ✅ Cores precisas do design system
- ✅ Espaçamentos e gaps conforme o Figma

### Componentes Ajustados
- Input de data com ícone de calendário e dropdown
- Botões de horário com estados visuais corretos
- Lista de agendamentos com ícones de período corretos
- Botão de exclusão (lixeira) com cor amarela

Veja o arquivo [CHANGELOG.md](./CHANGELOG.md) para detalhes técnicos completos.

## Próximos Passos (Melhorias Possíveis)

- [ ] Persistência de dados com localStorage
- [ ] Validação de horários já agendados
- [ ] Edição de agendamentos
- [ ] Filtro de agendamentos por período
- [ ] Notificações de sucesso/erro
- [ ] Testes unitários
- [ ] Integração com backend

## Licença

Este projeto foi desenvolvido como parte de um desafio educacional.

---

Desenvolvido com ❤️ para o desafio da Rocketseat
