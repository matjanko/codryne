# Ryzyka techniczne i prototypy

## Ryzyka

| Ryzyko | Dlaczego istotne | Minimalna mitigacja / test |
|---|---|---|
| stdin/stdout i diagnostyka mieszają się | psuje framing i parsowanie | osobny stdout, stderr/logi, test czystości plików |
| Dwa hosty mają różne API i lifecycle procesu | duplikuje adaptery i prowadzi do dryfu | wspólny, mały kontrakt procesu i HostBridge |
| JSON Schema nie wygeneruje poprawnych typów dla obu stacków | ręczne duplikaty i różnice semantyki | prototyp generowania TS i C#, test zgodności |
| Angular w webview ma inne ograniczenia niż przeglądarka | mock może działać, host nie | uruchomić oba hosty z tym samym buildem |
| Streaming modelu i JSON-RPC mają różne modele anulowania | UI może zostać w stanie loading | prototyp turnId, sekwencji i cancel |
| Lokalny backend ma nieprzewidywalny API i format streamingu | adapter może być zbyt specyficzny | pojedynczy prototyp backendu i stabilny port |
| Bezpieczne narzędzia bez ToolCalling są zbyt ograniczone | użytkownik może oczekiwać automatycznych działań | prototyp jawnej, potwierdzanej akcji i allowlist |
| Zapis historii narusza prywatność | dane mogą zostać zapisane w niespodziewanym miejscu | domyślnie pamięć, jawna konfiguracja trwałości |
| Monorepo i biblioteki są wprowadzane za wcześnie | koszt i złożoność przewyższają korzyści | zacząć od 4 głównych obszarów i wyciągać wspólne dopiero po duplikacji |
| Visual Studio i VS Code mają różny lifecycle webview | trudny wspólny host | najmniejszy wspólny HostBridge i osobne lifecycle adapterów |

## Decyzje wymagające prototypu

1. **Framing JSON-RPC:** newline-delimited JSON versus inny format. Kryterium: prostota, odporność na błędne/duże wiadomości i wszystkie hosty.
2. **HostBridge Angular:** minimalny interfejs i implementacje VS Code/Visual Studio/mock. Kryterium: ten sam Angular build działa w przeglądarce i obu hostach.
3. **Generowanie typów z JSON Schema:** czy TS i C# są generowane z wystarczającą kontrolą. Kryterium: brak ręcznych duplikatów i przewidywalna wersja.
4. **Adapter lokalnego modelu:** format streamingu jednego lokalnego backendu. Kryterium: stabilny stream, cancel i test błędu.
5. **Lifecycle Core:** kiedy i jak restartować proces. Kryterium: adapter wykrywa crash i timeout bez zawieszania UI.
6. **Granica narzędzi:** czy osobny proces/sandbox jest potrzebny. Kryterium: threat model i potrzeba izolacji, nie abstrakcja z góry.
7. **Trwałość:** in-memory versus plik. Kryterium: prywatność i oczekiwana funkcja sesji.
8. **Kompresja historii:** fixed window, summary czy inny mechanizm. Kryterium: zachowanie poprawności i limitów modelu.

