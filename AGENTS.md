# AGENTS.md

Ten monorepo ma powstać jako projekt własnego agentowego klienta do programowania dla VS Code i Visual Studio..

## Cel i granice

- Wspólny frontend: Angular.
- Rozszerzenie VS Code: TypeScript.
- Rozszerzenie Visual Studio: C#.
- Lokalny proces Agent Core: .NET 10.
- Komunikacja procesów: JSON-RPC 2.0 przez stdin/stdout.
- Kontrakty: JSON Schema.
- AI: tylko lokalny LLM.
- Agent Loop: własna implementacja bez natywnego ToolCalling.
- Bezpieczne narzędzia: Własny protokół wywoływania narzędzi oparty na promptach i odpowiedziach JSON.

## Priorytety

1. Prosty, możliwy do uruchomienia i przetestowania etap.
2. Brak zależności Agent Core od VS Code ani Visual Studio.
3. Maksymalne, realne współdzielenie kontraktów i logiki frontendowej.
4. Wspólne, wersjonowane kontrakty zamiast wielu niezsynchronizowanych definicji.
5. Bezpieczne domyślne ustawienia i jawne potwierdzanie operacji zmieniających stan.

## Struktura

Docelowy układ i uzasadnienie: [docs/repository.md](docs/repository.md).

## Zasady pracy

- Najpierw czytaj dokumenty: [architektura](docs/architecture.md), [komunikacja](docs/communication.md), [Agent Loop](docs/agent-loop.md).
- Nie dodawaj aplikacji ani generatora szkieletu bez osobnego etapu roadmapy.
- Nie kopiuj kontraktów ręcznie między częściami. Źródło prawdy to JSON Schema.
- Nie dodawaj zależności, gdy prostsza abstrakcja lub zwykły interfejs wystarczą.
- Nie dodawaj wielokrotnego IPC ani drugi serwer HTTP bez udokumentowanej potrzeby i prototypu.
- Nie łącz `stdout` procesu Agent Core z logami diagnostycznymi; stdout jest zarezerwowany dla JSON-RPC.
- Logi do `stderr` lub osobnego kanału/pliku diagnostycznego.
- Nigdy nie wysyłaj danych do zewnętrznego SaaS ani nie uruchamiaj lokalnego modelu przez usługę zdalną bez osobnej, świadomej decyzji.
- Nie implementuj natywnego ToolCalling.
- Implementuj własny protokół wywoływania narzędzi oparty na promptach i odpowiedziach JSON.

## Definicja gotowego

Każdy etap musi:

- mieć działającą i możliwą do przetestowania funkcjonalność,
- mieć prostą instrukcję uruchomienia i weryfikacji,
- zawierać testy obejmujące krytyczne ścieżki,
- nie pozostawiać sukcesu tylko na ręcznym klikaniu,
- aktualizować bezpośrednio związane kontrakty i dokumentację.

## Instrukcje części

- [Agent Core](docs/instructions/agent-core.md)
- [Angular frontend](docs/instructions/shared-ui.md)
- [Rozszerzenie VS Code](docs/instructions/vscode-extension.md)
- [Rozszerzenie Visual Studio](docs/instructions/visual-studio-extension.md)
- [Kontrakty](docs/instructions/contracts.md)
- [Narzędzia i bezpieczeństwo](docs/instructions/tools.md)
- [Testy i uruchamianie](docs/instructions/testing.md)

