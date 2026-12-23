# Instrukcja: kontrakty JSON Schema

## Źródło prawdy

- JSON Schema w `contracts/json-schema/`.
- Przykłady requestów, odpowiedzi i zdarzeń w `contracts/examples/`.
- Skrypty walidacji i generowania typów mają być powtarzalne.

## Zasady

- Nie kopiować schematów ręcznie między TypeScript i C#.
- Każda niekompatybilna zmiana potrzebuje nowej wersji kontraktu lub uzgodnionego migrowania.
- Schematy powinny definiować payloady i semantykę, nie szczegóły implementacji Core.
- Walidować wiadomości na granicach transportu i agregować błędy bez ujawniania sekretów.
- Zmiana kontraktu wymaga aktualizacji przykładów i testów.

## Pipeline docelowy

1. Walidacja wszystkich schematów.
2. Walidacja przykładów valid/invalid.
3. Generowanie typów dla TS i C# lub jawne potwierdzenie braku generowania.
4. Test zgodności wygenerowanych typów z runtime.

