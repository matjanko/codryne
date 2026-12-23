# Architektura

## Diagram wysokiego poziomu

```text
                         ┌──────────────────────┐
                         │ Lokalny LLM / model  │
                         └──────────┬───────────┘
                                    │ adapter modelu
┌──────────────┐             ┌───────▼──────────┐
│ VS Code host │◄──stdio────►│                  │
└──────┬───────┘             │   Agent Core     │
       │                     │   .NET 10        │
       │                     │                  │
       │             stdin/   │  - Agent Loop    │
       │             stdout   │  - session state │
       │                     │  - JSON-RPC      │
       │                     │  - port modelu   │
┌──────▼───────┐             │                  │
│ Visual Studio│◄──stdio────►│                  │
│ host         │             └────────┬─────────┘
└──────┬───────┘                      │
       │                              │ opcjonalnie lokalny
       └────── Angular UI ────────────┘ wykonawca narzędzi
```

Angular powinien być osadzany w obu IDE przez ich adaptery. Nie musi być uruchamiany bezpośrednio przez .NET ani znać transportu IDE.

## Komponenty

### Agent Core

Niezależny proces odpowiedzialny za:

- obsługę JSON-RPC i walidację kontraktów,
- zarządzanie sesją i kolejnością requestów,
- własny Agent Loop,
- adapter lokalnego modelu,
- przekazywanie zdarzeń streamingu do hosta,
- opcjonalną, jawną usługę narzędzi.

Agent Core nie może znać typów API VS Code ani Visual Studio.

### Angular / HostBridge

Angular komunikuje się z hostem poprzez abstrakcję `HostBridge`, np. metody send/query/subscribe. Implementacje:

- adapter VS Code,
- adapter Visual Studio,
- implementacja przeglądarkowa/mock.

Angular nie wie, czy pod spodem jest webview, przeglądarka lub jakiś konkretny transport.

### Adaptory IDE

Rozszerzenia:

- uruchamiają i monitorują Agent Core,
- przekazują JSON-RPC przez stdin/stdout,
- osadzają Angulara,
- implementują HostBridge,
- mapują operacje IDE na neutralne API kontraktowe,
- odpowiadają za uprawnienia i potwierdzenia wymagane przez konkretne środowisko.

## Granice i przepływ danych

1. UI wywołuje metodę HostBridge.
2. Adapter hosta mapuje ją na JSON-RPC lub lokalną operację hosta.
3. Agent Core waliduje request i wykonuje własny przepływ.
4. Zdarzenia strumieniowe wracają przez Agent Core → host → HostBridge → Angular.
5. Operacje IDE mogą być włączone osobnymi metodami i uprawnieniami, niezależnie od Agent Loop.

## Tooling

ToolCalling oznaczony jako niedozwolony obejmuje:

- formaty function/tool call modelu,
- parsowanie odpowiedzi modelu jako polecenia narzędzia,
- automatyczną kontynuację po wykonaniu narzędzia,
- dostęp modelu do listy narzędzi i ich schematów.

„Bezpieczne wykonywanie narzędzi” może być realizowane jako jawny przepływ użytkownika: UI wybiera akcję, host/proces narzędziowy wykonuje ją po walidacji i potwierdzeniu. Nie jest to ToolCalling.

## Ograniczenia, których nie należy przekraczać na starcie

- Brak serwera HTTP jako zastępstwa dla stdin/stdout.
- Brak wielu procesów i kilku protokołów bez udowodnionej potrzeby.
- Brak pluginowego systemu narzędzi na początku.
- Brak współdzielonego kodu C++/native tylko po to, by „maksymalnie współdzielić”.
- Brak abstrakcji bazowej dla wszystkich IDE, jeśli wystarcza mały HostBridge i dwa adaptery.

