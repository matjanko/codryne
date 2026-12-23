# Proponowana struktura monorepo

Poniższa struktura celowo oddziela współdzielone źródła od adapterów IDE i procesu wykonawczego.

```text
/
├── AGENTS.md
├── package.json                            # workspace frontendu i narzędzi JS
├── pnpm-workspace.yaml
├── dotnet.sln                              # rozwiązanie core i testów
├── contracts/
│   ├── json-schema/
│   ├── examples/
│   └── scripts/                            # generowanie/ walidacja
├── apps/
│   ├── agent-ui/                           # Angular
│   ├── agent-core/                         # proces .NET 10
│   ├── agent-vscode-extension/             # rozszerzenie do vscode
│   └── agent-visual-studio-extension/      # rozszerzenie do Visual Studio
├── docs/
│   ├── architecture.md
│   ├── communication.md
│   ├── agent-loop.md
│   ├── repository.md
│   ├── roadmap.md
│   ├── risks.md
│   └── instructions/
└── .github/
    └── workflows/
```

## Proponowany podział odpowiedzialności

- `contracts/`: jedyne źródło prawdy dla wiadomości, zdarzeń i błędów JSON-RPC. Schematy nie powinny zawierać szczegółów zależnych od IDE.
- `apps/agent-ui/`: aplikacja Angular. Odpowiada za UI i stan sesji, nie o konkretny transport ani konkretny IDE.
- `apps/agent-codecore/`: Agent Core i jego porty; .NET nie odwołuje się do API VS Code ani Visual Studio.
- `apps/agent-vscode-extension/`: adapter procesu i HostBridge dla VS Code.
- `apps/agent-visual-studio-extension/`: adapter procesu i HostBridge dla Visual Studio.

## Najmniejsze rozsądne monorepo na start

Nie tworzyć od razu wielu opakowań i bibliotecznych eksportów. Początkowo wystarczy:

```text
contracts/
apps/
docs/
```

Biblioteki współdzielone dodawać dopiero, gdy Angular uruchomiony w przeglądarce i jako osadzony frontend wykaże realną wspólną potrzebę.

