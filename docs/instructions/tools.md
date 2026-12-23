# Instrukcja: narzędzia i bezpieczeństwo

## Co to nie jest

Nie implementuj ToolCalling: model nie otrzymuje listy narzędzi ani schematów i Core nie parsuje jego odpowiedzi jako polecenia wykonania.

## Jawne narzędzia

- Akcja musi być wywołana przez UI/użytkownika lub osobny, jawnie zaprojektowany przepływ.
- UI wyświetla zakres i oczekiwanie.
- Operator wykonujący narzędzie używa allowlist i walidacji argumentów.
- Operacje mogące zmieniać pliki wymagają potwierdzenia i ograniczonego zakresu.
- Timeout, limit czasu i limit outputu są obowiązkowe.
- Wynik jest endpointem operacji; nie jest automatycznie wstrzykiwany do promptu modelu.

## Bezpieczeństwo

- Nie używać shell string; przekazywać argv.
- Nie używać funkcji wykonujących dowolny kod lub dowolny program bez osobnego zatwierdzenia.
- Traktować ścieżki jako niezasadzone aż do kanonicznej weryfikacji i allowlisty.
- Nie wysyłać sekretów do modelu ani logów.
- Sandbox/osobny proces należy prototypować przed implementacją, jeśli izolacja jest wymaganiem.

