# Instrukcja: Angular / shared UI

## Odpowiedzialność

- wspólny frontend Angular,
- HostBridge jako abstrakcja środowiska,
- stany UI, sesji i błędów,
- implementacja przeglądarkowa/mock.

## Zasady

- Angular nie importuje SDK VS Code ani Visual Studio.
- Wspólna aplikacja nie wie o konkretnym sposobie transportu JSON-RPC.
- HostBridge ma mały, neutralny interfejs dla metody send/query/subscribe i capabilities.
- Host/mock przeglądarkowy musi pozwalać uruchomić ten sam UI bez IDE.
- Nie wprowadzać biblioteki shared-ui dopóki nie ma co najmniej dwóch realnych, powtarzających się komponentów.
- Nie blokować całego UI podczas streamingu; delta i błąd mają czytelne stany.

## Minimalny UI MVP

- lista/identyfikacja sesji,
- pole wiadomości i wysyłka,
- stream odpowiedzi,
- cancel,
- stan błędu i retry,
- informacje o stanie Core/modelu.

