# Mój proces pracy

Uzywałem edytora tekstu ZED i uruchamiałem w nim narzędzia Claude AI - Haiku i Sonnet w zależności od skomplikowania zadania.

## Ogólne uwagi

Niestety nie jestem w pełni zadowolony z kodu. Wahałem się, czy opisywać moje wątpliwości, ale ostatecznie postanowiłem podzielić się przemyśleniami. Udało mi się dziiaj wygospodarować trochę czasu na zadanie rekrutacyjne, ale nie na tyle, żeby doprowadzić je do odpowiedniego stanu. W pracy zawodowej na pewno poświęciłbym więcej czasu na to zadanie i dokładnie analizował kod napisany przez AI. Dziś nie mogłem sobie na to pozwolić.

Miałem wątpliwości co do testów jednostkowych i TypeScript. Bałem się, że wprowadzenie ich może być uznane za nadgorliwość lub stratę czasu kosztem niezrealizowania jednego z zadań. Ale ostatecznie postanowiłem się napisać testy i użyć TypeScript, żeby zapewnić dobrą jakość kodu.

## Zadanie 1a

Jako promptu użyłem treści zadania, którą znalazłem w komentarzu w pliku `SourcesView.vue`.

Claude wykonał zadanie poprawnie, ale nieproszony przeniósł do `/utils` róznież drugą funkcję: `fmtDate`. Uznałem, ze to dobry pomysł.

W kolejnym kroku poprosiłem o doinstalowanie `vitest` i napisanie podstawowych testów jednostkowych do fukcji `fmtTime` i `fmtDate`. Zrobiłem CR testów i zostawiłem te, które obsługiwały podstawowe uzycia tych funkcji. Dla zapewnienia większego bezpieczeństwa kodu uznałem, że doinstaluję TypeScript.

W kolejnym kroku poprosiłem Claude o doinstalowanie TypeScript i przepisanie funkcji `fmtTime` i `fmtDate` na TypeScript.

Na koniec przeczytałem jeszcze raz cały kod.

## Zadanie 1b

Jako promptu użyłem treści zadania, którą znalazłem w komentarzu w pliku `Graph.vue`.

Zrobiłem CR kodu i w tym wypadku nie zmianiałem nic w rozwiazaniu od Claude.

## Zadanie 1c

Jako promptu użyłem treści zadania znalezionej w pliku `README.md`. Zauwazyłem, ze Claude zaczął przy okazji robić modyfikacje, o które go nie prosiłem - dodawać typy TypeScript do istniejących funkcji. Zatrzymałem go i poprosiłem o nie robienie żadnych zmian niezwiązanych z zadaniem.

Spytałem innego modelu (GPT) o to, czy w moim projekcie zostały jakieś hardcodowane teskty, które powinny zostać przetłumaczone, żeby upewnić się, że ani ja, ani Claude niczego nie przeoczyliśmy.

Poprosiłem o wyodrębnienie przełącznika jezyka do osobnego komponentu. Zrobiłem CR kodu i pooprosiłem Claude o poprawki takim promptem:

```
Get rid of logic in template. Make function that changes language and function that check if locale is active. Use TypeScript.
```

Na koniec zmodyfikowalem jedną linijkę CSS ręcznie, aby poprawić pozycję komponentu w nagłówku.

## Zadanie 2

Nie zrealizowałem go z braku czasu. Jestem gotów to zrobić w przyszłym tygodniu, jeżeli po analizie moich pozostałych zadań zdecydujesz, że jest to potrzebne w dalszej rekrutacji.

## Zadanie 3

Jako promptu użyłem treści zadania znalezionej w pliku `README.md`.

Rozwiązanie Claude miało błędy:

- placeholder w polu wyszukiwania był nieprzetłumaczony
- wyszkiwanie działało dopiero po kliknięciu przez użytikownika w `canvas`
- przycisk do czyszczenia pola wyszukiwania nie działał

W osobnych promptach poprosiłem o ich naprawę.

W kolejnym kroku poprosiłem o dodanie `debouce` do pola wyszukiwania, żeby zoptymalizować wydajność.
