---
name: git-commit
description: Przygotuj wiadomość Conventional Commits, wykonaj commit lub po akceptacji opublikuj i scal gałąź.
---

# Commit, publikacja i scalenie

## Kiedy użyć

Gdy użytkownik prosi o przygotowanie lub sprawdzenie wiadomości, wykonanie commita albo publikację i scalenie gałęzi.

## Kroki

1. **Ustal zakres.** Sprawdź indeks, zmiany poza indeksem i nowe pliki. Ustal, co należy do zadania. Przy publikacji sprawdź zdalne repozytorium i obie gałęzie. Domyślnie scalaj bieżącą gałąź do `main`, chyba że użytkownik wskazał inny kierunek.
2. **Przygotuj wiadomość.** Napisz krótki angielski nagłówek `type(scope): description`. Pomiń `scope`, jeśli brak jednoznacznego zakresu. Zmianę łamiącą oznacz `!`.
3. **Uzyskaj zgodę.** Przed commitem pokaż wiadomość, zakres i gałąź. Wskaż zmiany z tego samego zadania, które pozostaną lokalne, oraz wcześniejsze lokalne commity, które obejmie publikacja. Na gałęzi roboczej zaproponuj commit, publikację i scalenie w jednym pytaniu według wzoru poniżej. Przy prośbie o wyłącznie lokalny commit lub przy commicie na `main` zapytaj tylko o wiadomość i lokalny commit. Zaczekaj na wyraźną zgodę. Ponów pytanie, jeśli zmieni się wiadomość, zakres, repozytorium lub gałąź.
4. **Utwórz commit.** Po akceptacji zapisz uzgodnione zmiany. Przy zgodzie tylko na lokalny commit przejdź do wyniku.
5. **Opublikuj gałąź źródłową.** Wykonaj osobny `git push` wyłącznie na tę gałąź. Odczytaj jej identyfikator na serwerze i sprawdź, czy odpowiada zatwierdzonemu commitowi. Jeśli push lub weryfikacja się nie powiedzie, zatrzymaj się i podaj przyczynę.
6. **Scal do gałęzi docelowej.** Dopiero po potwierdzeniu publikacji scal zweryfikowane zmiany zgodnie z zasadami repozytorium. Przed scaleniem sprawdź, czy zdalna gałąź źródłowa nadal wskazuje zatwierdzony commit. Sprawdź wynik na zdalnej gałęzi docelowej.

### Wzór potwierdzenia publikacji i scalenia

Podstaw rzeczywistą wiadomość, zakres, nazwy gałęzi i nazwę zdalnego repozytorium.

```markdown
## Publikacja i scalenie zmian

### Wiadomość commita

`chore(skills): add commit publishing and merge workflow`

### Zakres

Commit obejmie zmianę skilla `git-commit`.

### Gałęzie

`Feature/ECOM-56` → `main`

### Potwierdzenie

Czy akceptujesz wiadomość i zgadzasz się na utworzenie commita, opublikowanie `Feature/ECOM-56` w `origin` oraz scalenie jej do `main`?
```

## Wynik

Na prośbę o tytuł zwróć sam nagłówek, a przy sprawdzaniu wskaż potrzebną korektę. Po operacji podaj identyfikator commita. Przy publikacji i scaleniu podaj osobno stan zdalnej gałęzi źródłowej, zdalnej gałęzi docelowej i lokalnego odpowiednika gałęzi docelowej. Jeśli lokalna gałąź jest w tyle, wskaż to wprost. Przy tym samym identyfikatorze obu zdalnych gałęzi ich porównanie jest puste.
