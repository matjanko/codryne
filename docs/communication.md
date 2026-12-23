# Komunikacja między procesami

## Transport

Agent Core jest uruchamiany jako proces potomny przez adapter IDE. Komunikacja odbywa się przez:

- `stdin`: komunikaty JSON-RPC od hosta do Agent Core,
- `stdout`: komunikaty JSON-RPC od Agent Core do hosta,
- `stderr`: logi diagnostyczne, nigdy komunikaty protokołu,
- osobny plik lub kanał diagnostyczny: opcjonalne szczegółowe logi.

Rekomendowany framing na start: jedna wiadomość JSON na linię (newline-delimited JSON). Linie muszą być jedną pojedynczą, kompaktową wartością JSON bez logów na stdout.

## JSON-RPC 2.0

Wiadomości mają standardową strukturę JSON-RPC:

- request: `jsonrpc`, `id`, `method`, opcjonalnie `params`,
- notification: `jsonrpc`, `method`, opcjonalnie `params`,
- response: `jsonrpc`, `id`, `result` lub `error`,
- błąd: `code`, `message`, opcjonalne `data`.

Na start wiadomości nie są wielowątkowo dzielone na osobne sesje połączeń. Host jest odpowiedzialny za korelowanie odpowiedzi po `id`, adaptery powinny obsłużyć timeout i utratę procesu.

## Schematy i wersjonowanie

JSON Schema jest źródłem kontraktów dla:

- `params` i `result` requestów,
- payloadów notyfikacji i zdarzeń,
- struktur błędów domenowych,
- podstawowych modeli sesji i wiadomości.

Konwencje:

- jeden katalog schematów per metoda lub zdarzenie,
- stabilne nazwy metod i nazw pól,
- wersjonowanie kontraktów, np. `codryne.agent.start` i osobna wersja schematów przy zmianie niekompatybilnej,
- przykłady JSON dla pozytywnych i negatywnych przypadków,
- walidacja na granicach obu stron,
- generowanie typów JavaScript/TypeScript i C# z schematów tylko po uzgodnionym pipeline.

Schematy nie powinny opisywać wewnętrznych klas Agent Core ani API IDE.

## Przykładowe metody

To propozycja etapu MVP, nie lista gotowej implementacji:

- `session.create`
- `session.close`
- `chat.send`
- `chat.cancel`
- `model.status`
- `host.capabilities`

Zdarzenia:

- `chat.delta`
- `chat.completed`
- `chat.failed`
- `core.status`

Nazwy i namespace mogą zostać zastąpione jednym ustalonym namespace’em projektu, ale dwa kontrakty powinny mieć tę samą semantykę.

## Kolejność i korelacja

- `chat.send` może na starcie od razu zwracać potwierdzenie, a kolejne fragmenty będą notyfikacjami.
- Każdy turn ma `sessionId`, `turnId` i opcjonalny `requestId`.
- Zdarzenia strumieniowe mają rosnący numer sekwencyjny w ramach turna.
- Host ignoruje przeterminowane lub nieznane zdarzenia i nie traktuje ich jako błędu protokołu.
- Anulowanie to osobna metoda `chat.cancel`; brak niezwłocznej gwarancji zatrzymania modelu, UI musi obsługiwać stan „anulowanie”.

## Błędy

Kody JSON-RPC:

- standardowe kody dla niepoprawnego requestu i metody,
- zakres aplikacyjny dla błędów domenowych,
- szczegóły w `data.errorCode`, `retryable`, `details`.

Dane błędu nie mogą zawierać nieocenzowanych logów ani sekretów.

## Bezpieczeństwo procesu

- stdout procesu musi być czysty i deterministyczny.
- Adapter powinien weryfikować ścieżkę wykonywalnego pliku.
- Nie przekazywać niepełnych argumentów jako string shell; używać przekazanego argv.
- Proces Core nie powinien automatycznie przejmować uprawnień hosta.
- Nie łączyć potoków procesów bez limitów rozmiaru i kolejki.

