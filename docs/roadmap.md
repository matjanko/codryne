# Roadmapa

Zadania są celowo małe i możliwie niezależne. Kolejność jest rekomendowana; zadanie można uznać za zakończone dopiero po spełnieniu kryteriów akceptacji i uruchomieniu minimalnej weryfikacji.

## 0. Dokręcenie decyzji i repo

**Zadanie:** Utworzyć minimalny workspace monorepo i pliki narzędziowe bez implementacji aplikacji.

**Kryteria akceptacji:**
- workspace JS i rozwiązanie .NET można zidentyfikować,
- README/AGENTS opisuje sposób uruchamiania,
- brak pustych „placeholderowych” projektów oznaczanych jako gotowe.

## 1. Minimalne JSON Schema

**Zadanie:** Dodać schematy dla sesji, wiadomości, zdarzeń i podstawowych błędów.

**Akceptacja:**
- przykłady valid i invalid przechodzą walidator,
- schematy są wersjonowane i opisane,
- dokumentacja metod odpowiada schematom.

## 2. Prototyp procesu Core echo

**Zadanie:** Uruchomić proces .NET 10 czytający JSON-RPC ze stdin i odpowiadający przez stdout.

**Akceptacja:**
- request i response są skorelowane po `id`,
- stdout nie zawiera logów,
- można przetestować przez prostą pipe/host test,
- utrata/framing niewłaściwej wiadomości jest obsłużona przewidywalnie.

## 3. Przód Angular: shell i mock HostBridge

**Zadanie:** Utworzyć minimalny Angular shell z implementacją przeglądarkową/mock HostBridge.

**Akceptacja:**
- aplikacja działa w przeglądarce,
- można wysłać wiadomość i zobaczyć odpowiedź mocka,
- stany loading/error/cancel są widoczne,
- UI nie importuje konkretnego adaptera IDE.

## 4. Adapter VS Code

**Zadanie:** Uruchomić Angular w webview i przekazywać wiadomości HostBridge przez proces Core.

**Akceptacja:**
- rozszerzenie uruchamia i zatrzymuje Core,
- round-trip echo/tekst działa,
- restart procesu jest obsłużony,
- błąd startu jest widoczny użytkownikowi.

## 5. Adapter Visual Studio

**Zadanie:** Dostarczyć minimalne osadzenie Angulara i uruchomienie tego samego protokołu.

**Akceptacja:**
- Visual Studio host uruchamia Core i Angular,
- round-trip jest zgodny z adapterem VS Code,
- błąd startu i utrata procesu są widoczne,
- nie ma zależności Core od Visual Studio.

## 6. Adapter lokalnego modelu

**Zadanie:** Podłączyć jeden konkretny lokalny backend przez pojedynczy port/adapter.

**Akceptacja:**
- non-stream i stream działa na co najmniej jednym backendzie,
- brak danych wychodzi poza maszynę lokalną,
- błąd backendu i timeout są testowalne,
- model nie otrzymuje Tool definitions.

## 7. Minimalny Agent Loop

**Zadanie:** Zaimplementować jeden turn: historia, prompt, stream i zakończenie.

**Akceptacja:**
- delta są uporządkowane i korelowane turnem,
- anulowanie kończy turn,
- błędny/utracony strumień nie pozostawia UI in loading,
- testy obejmują kolejność i błąd.

## 8. Historii sesji

**Zadanie:** Dodać prostą historię in-memory i opcjonalnie trwałe przechowywanie po decyzji.

**Akceptacja:**
- kolejne turny widzą wcześniej ustaloną historię,
- limity kontekstu są stosowane przewidywalnie,
- brak domyślnego zbędnego trwałego logowania,
- testy odtworzenia i trimowania.

## 9. Bezpieczny prototyp narzędzia

**Zadanie:** Jeden jawnie wywołany i potwierdzony odczyt/narzędzie bez ToolCalling.

**Akceptacja:**
- akcja wymaga jawnego wyboru i potwierdzenia,
- ścieżka i argumenty są allowlistowane i walidowane,
- czas i output są limitowane,
- odpowiedź nie trafia automatycznie do modelu jako Tool result.

## 10. Ujednolicenie kontraktów i typów

**Zadanie:** Wygenerować typy dla Angular/TS i C# z JSON Schema.

**Akceptacja:**
- CI sprawdza zgodność wygenerowanych typów,
- ręczne duplikaty są usunięte,
- zmiana schematów powoduje kontrolowane odświeżenie typów.

## 11. CI i pakowanie

**Zadanie:** Dodać minimalny pipeline build/test i instrukcje uruchamiania.

**Akceptacja:**
- Core, Angular i oba hosty mają komendę weryfikacyjną,
- CI uruchamia krytyczne testy kontraktów i round-trip,
- brak wymagania ręcznych, niewidocznych kroków.

