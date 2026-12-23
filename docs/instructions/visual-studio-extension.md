# Instrukcja: rozszerzenie Visual Studio

## Odpowiedzialność

- lifecycle procesu Agent Core,
- osadzenie Angulara,
- implementacja HostBridge dla Visual Studio,
- mapowanie operacji hosta i uprawnień.

## Zasady

- C# ma pełnić rolę adaptera IDE.
- Agent Core nie może zależeć od Visual Studio ani od typów SDK.
- Utrzymać semantykę HostBridge zgodną z VS Code i mockiem.
- Zdecydować i udokumentować mechanizm osadzenia Angulara; nie wybierać technologii bez prototypu.
- Obsłużyć unload/close Visual Studio i utratę procesu.

## Weryfikacja

- uruchomienie rozszerzenia w Visual Studio,
- round-trip wiadomości przez Core,
- start, crash i restart procesu,
- błędy diagnostyczne widoczne użytkownikowi,
- porównanie działania z tym samym Angular buildem co w VS Code.

