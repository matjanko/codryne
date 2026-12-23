# Instrukcja: Agent Core

## Odpowiedzialność

- proces .NET 10 niezależny od konkretnych IDE,
- JSON-RPC i framing stdin/stdout,
- własny Agent Loop,
- adapter lokalnego modelu,
- stan sesji i korelacja turnów.

## Zasady

- Nie odwołuj się do pakietów i typów VS Code lub Visual Studio.
- Nie używaj stdout do logów ani diagnostyki.
- Waliduj JSON-RPC i payloady kontraktów na granicy procesu.
- Nie implementuj ToolCalling ani funkcjonalności sterowanych przez odpowiedź modelu.
- Traktuj komunikację modelu i narzędzia jako osobne porty/adaptery.
- Utrzymuj testy procesu możliwe do uruchomienia bez IDE.

## Definicja gotowości części

- uruchomienie procesu i round-trip JSON-RPC,
- poprawne logowanie błędów do stderr/logu,
- obsługa utraty transportu i anulowania,
- testy jednostkowe loopu i transportu,
- instrukcja uruchomienia z minimalnym hostem testowym.

