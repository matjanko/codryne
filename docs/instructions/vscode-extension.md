# Instrukcja: rozszerzenie VS Code

## Odpowiedzialność

- lifecycle procesu Agent Core,
- osadzenie Angulara w webview,
- implementacja HostBridge dla VS Code,
- mapowanie operacji hosta i uprawnień.

## Zasady

- Trzymać TypeScript jako kod adaptera, nie jako duplikat logiki Agent Core.
- Proces Core uruchamiać przez argv, bez string shell.
- Obsługiwać zamknięcie webview i śmierć procesu.
- Nie logować payloadów rozmowy bez wyraźnej, udokumentowanej zgody i potrzeby.
- Implementacja HostBridge może mapować capabilities, a nie udostępniać modelowi dowolny API VS Code.

## Weryfikacja

- uruchomienie rozszerzenia w Extension Host,
- round-trip wiadomości przez Core,
- start, crash i restart procesu,
- działanie Angulara i mocków,
- czytelny błąd dla niedostępnego core/modelu.

