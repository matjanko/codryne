# Agent Loop

## Definicja

Agent Loop jest własnym, deterministycznym przepływem zarządzającym turnem użytkownika i odpowiedzią lokalnego modelu. Nie implementuje ToolCalling i nie interpretuje odpowiedzi modelu jako wywołania narzędzia.

## Minimalna pętla MVP

1. Host przesyła `chat.send` z sesją i wiadomością użytkownika.
2. Core waliduje request i tworzy identyfikator turna.
3. Core buduje ograniczoną historię i prompt na podstawie bieżącej sesji.
4. Core wywołuje adapter lokalnego modelu.
5. Adapter strumieniuje fragmenty odpowiedzi.
6. Core przekazuje zdarzenia `chat.delta` i ich sekwencję.
7. Po zakończeniu Core przekazuje `chat.completed`.
8. Na błędzie lub anulowaniu Core przekazuje `chat.failed` lub odpowiedni stan zakończony.

## Brak ToolCalling

Agent Loop nie:

- pokazuje modelowi listy narzędzi,
- korzysta z formatów function/tool calls,
- parsuje odpowiedzi pod kątem nazwy narzędzia i argumentów,
- wykonuje narzędzie po odpowiedzi modelu,
- wywołuje ponowną inferencję po automatycznym wyniku narzędzia.

Tekst modelu ma pozostać tekstem odpowiedzi. Jeśli model zwróci tekst przypominający polecenie narzędzia, Core traktuje go jako tekst, chyba że osobny, jawnie zaprojektowany parser zostanie zaakceptowany jako osobna funkcja.

## Jawne narzędzia

Niezależny przepływ narzędzi może działać tylko na jawną akcję użytkownika lub ustalony przepływ UI:

1. UI prezentuje możliwą akcję i zakres.
2. Użytkownik potwierdza.
3. Host/adapters wykonuje lub przekazuje akcję do ograniczonego wykonawcy.
4. Wynik jest zwracany jako wynik operacji, nie jako ukryty wejście modelu.

Pierwsza wersja może nie mieć żadnego wykonawcy narzędzi; powinna być w stanie działać jako czat i generowanie tekstu.

## Stan i historia

Do MVP:

- historia per sesja,
- limit liczby wiadomości i tokenów,
- polityka trimowania/kompresji zgodna z limitami modelu,
- brak trwałego magazynu poza wymaganiami użytkownika,
- możliwy in-memory context i opcjonalnie prosta zapis/odczyt sesji.

Nie implementować automatycznej „pamięci” ani indeksowania repozytorium bez osobnego etapu i decyzji o prywatności.

## Cancel i błędy

- anulowanie powinno być idempotentne,
- po anulowaniu Core musi zatrzymać lub przestać konsumować strumień modelu,
- zakończony turn nie może później emitować delta,
- błąd modelu musi być mapowany na czytelny błędny stan sesji,
- timeouty i retries wymagają osobnych, prostych polityk.

## Granice odpowiedzialności

- Core: kolejność, historia, prompt, adapter modelu i zdarzenia.
- Adapter modelu: komunikacja z konkretnym lokalnym backendem.
- Host: uprawnienia IDE i operacje użytkownika.
- Angular: prezentacja stanu i akcje.

