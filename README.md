# BestCRM – tytuły działań w kartach

Rozszerzenie Chrome (Manifest V3) pokazuje tytuł otwartego działania BestCRM w tytule karty. Działa tylko na `https://crm.debesto.com/*`.

## Kod i instalacja testowa

Kod wersji 1.1.3 znajduje się w `manifest.json`, `content.js` i katalogu `icons/`.

1. Pobierz repozytorium jako ZIP i rozpakuj je.
2. Otwórz `chrome://extensions` i włącz **Tryb dewelopera**.
3. Wyłącz wersję z Chrome Web Store na czas testu, aby obie kopie nie zmieniały tytułu równocześnie.
4. Kliknij **Załaduj rozpakowane** i wskaż katalog z plikiem `manifest.json`.
5. Odśwież otwarte karty BestCRM.

Wersja 1.1.3 pomija ukryte pola tytułu, ogranicza reakcję na zmiany niezwiązane z działaniem i obsługuje różne etykiety pola tytułu, w tym rezerwacje. Zmiana została sprawdzona lokalnie na przykładowej stronie. Użytkownik potwierdził test wersji 1.1.3 w realnym BestCRM, w tym działania typu rezerwacja. Wersja nie została jeszcze opublikowana w Chrome Web Store.

## Prywatność

[Polityka prywatności](index.html) jest nadal dostępna pod dotychczasowym adresem używanym przez Chrome Web Store. Rozszerzenie odczytuje widoczny tytuł działania lokalnie w przeglądarce, nie wysyła go do zewnętrznych usług i nie zapisuje go w osobnej bazie.

## Zakres

Repozytorium obejmuje wyłącznie funkcję tytułów kart. Projekt powiadomień BestCRM jest wstrzymany i nie stanowi części tej wersji.
