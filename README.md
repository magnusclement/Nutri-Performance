# 🥗 Nutri Performance

**Progressive Web App de Nutrição Esportiva com Agente Especializado**

Um PWA completo que atua como seu coach pessoal de nutrição esportiva, oferecendo planos personalizados de dieta em ciclos de 45 dias com acompanhamento inteligente e re-avaliações automáticas.

## 🚀 Características Principais

### 🤖 Agente Especializado em Nutrição Esportiva
- **IA Avançada**: Agente baseado em GPT especializado em nutrição esportiva e recursos ergogênicos
- **Conhecimento Científico**: Base em fisiologia do exercício, metabolismo energético e suplementação
- **Personalização Total**: Cálculos precisos de macronutrientes adaptados ao seu perfil e objetivos

### 📋 Sistema de Anamnese Completa
- **5 Etapas Detalhadas**: Dados pessoais, objetivos, preferências alimentares, rotina de treinos e suplementação
- **Interface Intuitiva**: Formulário progressivo com validação em tempo real
- **Histórico Completo**: Armazenamento de todas as anamneses para comparação de evolução

### 🔄 Ciclos de 45 Dias
- **Monitoramento Automático**: Acompanhamento diário do progresso com notificações inteligentes
- **Re-avaliação Inteligente**: Sistema detecta automaticamente quando um ciclo está terminando
- **Adaptação Contínua**: Novos planos baseados no progresso e mudanças do usuário

### 📱 Progressive Web App (PWA)
- **Instalável**: Funciona como app nativo no celular e desktop
- **Offline Ready**: Funcionalidades básicas disponíveis sem internet
- **Responsivo**: Interface otimizada para todos os dispositivos
- **Performance**: Carregamento rápido e experiência fluida

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18** - Framework principal
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Estilização
- **Shadcn/UI** - Componentes de interface
- **Lucide React** - Ícones
- **PWA** - Service Worker e manifest

### Backend
- **Flask** - Framework web Python
- **SQLAlchemy** - ORM para banco de dados
- **SQLite** - Banco de dados
- **OpenAI API** - Integração com GPT para o agente
- **Flask-CORS** - Suporte a CORS

### Infraestrutura
- **GitHub** - Controle de versão
- **Manus Deploy** - Implantação automática
- **Docker Ready** - Containerização preparada

## 📁 Estrutura do Projeto

```
Nutri-Performance/
├── frontend/                 # PWA React
│   ├── src/
│   │   ├── components/      # Componentes React
│   │   ├── services/        # Serviços de API
│   │   ├── hooks/          # Custom hooks
│   │   └── utils/          # Utilitários
│   ├── public/             # Arquivos estáticos
│   └── dist/               # Build de produção
├── backend/                 # API Flask
│   ├── src/
│   │   ├── models/         # Modelos de dados
│   │   ├── routes/         # Rotas da API
│   │   ├── services/       # Lógica de negócio
│   │   └── static/         # Frontend buildado
│   └── requirements.txt    # Dependências Python
├── docs/                   # Documentação
├── scripts/                # Scripts de automação
└── README.md              # Este arquivo
```

## 🎯 Funcionalidades Implementadas

### ✅ Core Features
- [x] Sistema completo de anamnese em 5 etapas
- [x] Agente de nutrição com IA integrada
- [x] Cálculo automático de necessidades nutricionais
- [x] Geração de planos de refeições personalizados
- [x] Sistema de ciclos de 45 dias
- [x] Dashboard de progresso e acompanhamento
- [x] Interface PWA responsiva

### ✅ Funcionalidades Avançadas
- [x] Gerenciamento inteligente de ciclos
- [x] Notificações automáticas de renovação
- [x] Análise de progresso baseada em dados
- [x] Sugestões personalizadas para próximos ciclos
- [x] Histórico completo de ciclos anteriores
- [x] Sistema de extensão de ciclos

### ✅ Interface e UX
- [x] Design moderno e profissional
- [x] Navegação intuitiva
- [x] Feedback visual em tempo real
- [x] Componentes acessíveis
- [x] Tema personalizado (verde/azul/laranja)
- [x] Animações e transições suaves

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- Python 3.11+
- Git

### Instalação e Execução

1. **Clone o repositório**
```bash
git clone https://github.com/magnusclement/Nutri-Performance.git
cd Nutri-Performance
```

2. **Configure o Backend**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Linux/Mac
# ou
venv\Scripts\activate     # Windows
pip install -r requirements.txt
```

3. **Configure as variáveis de ambiente**
```bash
export OPENAI_API_KEY="sua_chave_openai"
export OPENAI_API_BASE="https://api.openai.com/v1"
```

4. **Execute o Backend**
```bash
python src/main.py
```

5. **Configure o Frontend**
```bash
cd ../frontend
npm install
```

6. **Execute o Frontend**
```bash
npm run dev
```

7. **Acesse a aplicação**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 📖 Documentação

- [Blueprint Técnico](docs/BLUEPRINT.md) - Arquitetura e especificações técnicas
- [Roadmap](docs/ROADMAP.md) - Plano de desenvolvimento futuro
- [API Documentation](docs/API.md) - Documentação completa da API
- [Deployment Guide](docs/DEPLOYMENT.md) - Guia de implantação

## 🤝 Contribuição

Este projeto está em desenvolvimento ativo. Contribuições são bem-vindas!

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👥 Equipe

- **Desenvolvimento**: Manus AI Agent
- **Conceito e Direção**: Magnus Premium

## 🔗 Links Úteis

- [Repositório GitHub](https://github.com/magnusclement/Nutri-Performance)
- [Demo Online](https://nutri-performance.manus.app) *(em breve)*
- [Documentação Completa](docs/)

---

**Nutri Performance** - Transformando a nutrição esportiva através da tecnologia e inteligência artificial.

