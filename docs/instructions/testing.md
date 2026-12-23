# Instrukcja: testy i uruchamianie

## Poziomy testów

- kontrakty: schematy i przykłady,
- Core: transport, korelacja, Agent Loop i cancel,
- Angular: komponenty oraz HostBridge z mockiem,
- hosty: smoke test lifecycle procesu i round-trip,
- bezpieczeństwo narzędzi: allowlist, limity i potwierdzenia.

## Właściwości testów

- Testy hostów nie mogą być jedynym sposobem weryfikacji Core.
- Mock HostBridge musi działać bez uruchomionego IDE.
- Testy streamingowe powinny obejmować częściowe delta, anulowanie i utratę strumienia.
- Testy transportu powinny wykazać czysty stdout i brak logów protokołu na stderr.

## Odporność na środowisko

- lokalny model i jego binarka nie mogą być wymagane do każdej kompilacji,
- testy integracyjne powinny mieć możliwość mockowania/adnotowania backendu,
- artefakty buildów i instrukcje uruchomienia powinny być jednoznaczne,
- CI nie powinien zakładać interaktywnego promptu ani dostępnych IDE.

