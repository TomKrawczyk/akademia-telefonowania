/* Część IV–V: metoda Mrozowskiego — 27 zasad, matryca pytań, 4U, DSA, sojusz */
(function () {
  var A = window.ACADEMY;
  A.deckCount = 22;
  A.parts.push({
    name: 'Część IV — Metoda Mrozowskiego',
    modules: [
      {
        n: '09',
        title: 'Mrozowski: telefon jako rzemiosło, nie talent',
        lede: 'Polska szkoła sprzedaży telefonicznej: 27 zasad rozmowy, matryca pytań, neutralizacja obiekcji i sojusz z klientem zamiast walki.',
        md: `Mateusz Mrozowski jest jednym z najbardziej rozpoznawalnych polskich trenerów sprzedaży telefonicznej — trener biznesu, członek Polskiego Towarzystwa Trenerów Biznesu, autor kursów i książek o sprzedaży. Jego metoda jest cenna z jednego powodu: **nie opiera się na charyzmie, a na strukturze**. Daje handlowcowi coś, co można powtórzyć w poniedziałek, niezależnie od nastroju i osobowości.

## Cztery filary jego podejścia
1. **27 zasad rozmowy telefonicznej** — zbiór reguł operacyjnych, które opisują, co robi 5% najlepszych, a czego nie robi pozostałe 95%.
2. **Matryca zadawania pytań** — uporządkowany zestaw pytań pogrupowanych według funkcji, z którego buduje się własny skrypt rozmowy.
3. **Neutralizacja obiekcji** — obiekcji się nie „zbija”, tylko neutralizuje: najpierw ją usłyszeć i uznać, potem ustalić fakt, a na końcu uruchomić rozwiązanie.
4. **Sojusz z klientem** — zamiast walki o argument, budowa wspólnego frontu przeciw problemowi. Klient nie jest przeciwnikiem, z którym się dyskutuje; jest sojusznikiem, z którym rozwiązuje się jego sprawę.

## Zdanie, które zmienia proporcje
W jego materiale pojawia się obserwacja, którą warto zapamiętać jako punkt wyjścia: w rozmowie telefonicznej masz **znacznie więcej czasu na zrobienie pierwszego wrażenia niż na spotkaniu twarzą w twarz**, bo nie ma dodatkowych bodźców wizualnych. Konsekwencja jest praktyczna: pierwsze zdanie waży więcej niż cała prezentacja, a jego brak przygotowania kosztuje więcej niż brak wiedzy o produkcie.

> Sprzedaż telefoniczna nie polega na tym, żeby mieć lepsze argumenty. Polega na tym, żeby klient chciał z tobą rozmawiać dłużej niż 30 sekund.

## Dlaczego to nie jest „skrypt”
Skrypt jest zbiorem zdań do wypowiedzenia. Matryca jest zbiorem pytań do wyboru. Różnica jest ogromna: skrypt zakłada, że klient podąży twoją ścieżką; matryca zakłada, że to ty podążasz za jego odpowiedziami. W metodzie Mrozowskiego materiał do nauki to **struktury i pytania**, a nie kwestie do recytowania.

! Uwaga terminologiczna: w tej akademii rozwijamy elementy metody Mrozowskiego (27 zasad, matryca pytań, 4U, model DSA) na potrzeby własnego szkolenia. Jeśli w waszym materiale wewnętrznym te nazwy mają inne rozwinięcie, podmieniamy tylko dany moduł — reszta akademii zostaje bez zmian.`,
        key: [
          'Metoda Mrozowskiego opiera się na strukturze i pytaniach, nie na charyzmie.',
          'Cztery filary: 27 zasad, matryca pytań, neutralizacja obiekcji, sojusz z klientem.',
          'W telefonie pierwsze zdanie waży więcej niż na spotkaniu, bo nie ma bodźców wizualnych.'
        ],
        quiz: {
          q: 'Czym matryca pytań różni się od skryptu?',
          opts: ['Jest dłuższa', 'Skrypt narzuca ścieżkę, matryca pozwala podążać za odpowiedziami klienta', 'Matryca służy tylko do obiekcji', 'Nie ma różnicy'],
          a: 1,
          why: 'Skrypt zakłada jedną ścieżkę. Matryca daje zestaw pytań według funkcji, z którego wybierasz kolejne w zależności od tego, co usłyszysz.'
        }
      },
      {
        n: '10',
        title: '27 zasad rozmowy telefonicznej',
        lede: 'Reguły operacyjne pogrupowane w pięć bloków — z tym, co robi 5% najlepszych.',
        md: `Zasady nie są po to, żeby recytować je na szkoleniu. Są po to, żeby po rozmowie móc sprawdzić, którą złamałeś. Poniżej pełny przegląd w pięciu blokach — każda zasada sformułowana tak, żeby dała się zweryfikować.

## Blok 1: przygotowanie (zasady 1–5)
1. Zanim wybierzesz numer, wiesz, co chcesz osiągnąć w tej rozmowie.
2. Znasz jedno konkretne zdarzenie w firmie klienta — nie branżę, a zdarzenie.
3. Masz przygotowane trzy pytania, z których pierwsze zadajesz po 20 sekundach.
4. Wiesz, kto odbierze i jaką rolę pełni.
5. Masz zapisaną kartkę: cel, pytania, jedna liczba.

## Blok 2: otwarcie (6–11)
6. Nie przepraszasz za dzwonienie.
7. Pierwsze zdanie zawiera powód, nie prezentację firmy.
8. Mówisz wolniej niż normalnie — przynajmniej w pierwszym zdaniu.
9. Po prośbie o zgodę na rozmowę milczysz.
10. Nie używasz słowa „oferta” w pierwszych 30 sekundach.
11. Nie czytasz — nawet jeśli masz skrypt przed sobą.

## Blok 3: pytania i diagnoza (12–18)
12. Na jedno twoje zdanie przypadają co najmniej dwa zdania klienta.
13. Pytania są krótkie — najwyżej 12 słów.
14. Po każdym pytaniu czekasz, aż klient skończy myśl.
15. Nie odpowiadasz na własne pytania.
16. Pytasz o konsekwencję, nie tylko o stan obecny.
17. Pytasz o osobę decyzyjną przed prezentacją, nie po.
18. Notujesz liczby, których użył klient.

## Blok 4: obiekcje (19–23)
19. Nie przerywasz obiekcji w połowie.
20. Nie zbijasz obiekcji argumentem — najpierw ją uznajesz.
21. Odpowiadasz na obiekcję pytaniem, jeśli nie wiesz, co pod nią jest.
22. Nie obniżasz ceny w odpowiedzi na pierwszą obiekcję.
23. Po odpowiedzi sprawdzasz, czy obiekcja zniknęła: „czy to rozwiewa wątpliwość?”.

## Blok 5: domknięcie i po rozmowie (24–27)
24. Proponujesz dwa konkretne terminy, nie pytasz „kiedy”.
25. Ustalenia powtarzasz na głos przed zakończeniem.
26. Mail z podsumowaniem wysyłasz tego samego dnia.
27. Wpis w CRM robisz przed następnym telefonem.

> Zasady nie są po to, żeby je znać. Są po to, żeby wybrać jedną i łamać ją świadomie — dopóki nie przestaniesz.

! Praktyka: nie wdrażaj 27 zasad naraz. Wybierz trzy, które łamiesz najczęściej, i przez dwa tygodnie pracuj tylko nad nimi. Pozostałe 24 i tak się poprawią, bo są ze sobą powiązane.`,
        key: [
          'Pięć bloków: przygotowanie, otwarcie, pytania, obiekcje, domknięcie.',
          'Każda zasada musi być weryfikowalna — inaczej jest hasłem, nie regułą.',
          'Wdrażaj trzy zasady naraz, nie dwadzieścia siedem.'
        ],
        quiz: {
          q: 'Która zasada dotyczy proporcji w rozmowie?',
          opts: ['Nie przepraszaj za dzwonienie', 'Na jedno twoje zdanie przypadają co najmniej dwa zdania klienta', 'Proponuj dwa terminy', 'Wpis do CRM przed następnym telefonem'],
          a: 1,
          why: 'Proporcja mówienia jest najlepszym pojedynczym wskaźnikiem diagnozy. Jeśli mówisz więcej niż klient, nie sprzedajesz — prezentujesz.'
        }
      },
      {
        n: '11',
        title: 'Matryca zadawania pytań',
        lede: 'Jak zbudować własną matrycę: cztery wymiary, trzy głębokości i reguły przejścia.',
        md: `Matryca to tabela pytań, z której wybierasz w trakcie rozmowy. Nie jest listą do przejścia od góry do dołu — jest mapą, po której się poruszasz. Zbudowanie własnej zajmuje około godziny i wystarcza na lata.

## Cztery wymiary pytań
| Wymiar | Funkcja | Przykład |
| Sytuacja | ustalić fakty | „Jak dziś wygląda u was obsługa zamówień?” |
| Problem | wydobyć trudność | „Co w tym najbardziej przeszkadza?” |
| Konsekwencja | policzyć koszt | „Ile to kosztuje miesięcznie?” |
| Decyzja | ustalić mapę | „Kto jeszcze patrzy na tę decyzję?” |

## Trzy głębokości
Każdy wymiar ma trzy poziomy: ogólny, konkretny i liczbowy. Przykład dla konsekwencji:
1. Ogólny: „Czy to was jakoś obciąża?”
2. Konkretny: „Co się dzieje, gdy zdarza się to w szczycie sezonu?”
3. Liczbowy: „Ile dni w miesiącu to się zdarza i ile kosztuje jeden dzień?”

Przejście na poziom liczbowy jest najważniejszym momentem rozmowy — tam problem staje się pieniądzem, a nie opinią.

## Reguły przejścia
- Z sytuacji do problemu: gdy klient podał fakt i zamilkł.
- Z problemu do konsekwencji: gdy użył słowa wartościującego („uciążliwe”, „denerwujące”, „za dużo”).
- Z konsekwencji do decyzji: gdy podał liczbę.
- Z decyzji do prezentacji: gdy znasz osobę decyzyjną i kryterium.

## Ćwiczenie: matryca 16 pytań
Zbuduj tabelę 4×4: cztery wymiary × cztery pytania. Dla każdego pytania zapisz, jaką odpowiedź chcesz usłyszeć. Jeśli nie umiesz odpowiedzieć, pytanie jest złe — służy twojej ciekawości, nie diagnozie.

~ W praktyce wystarcza 12–16 dobrych pytań. Handlowcy, którzy mają ich pięćdziesiąt, zadają zwykle te same trzy — te, które pamiętają.

> Matryca nie chroni cię przed trudnymi pytaniami klienta. Chroni cię przed zadawaniem pytań, które nic nie wnoszą.`,
        key: [
          'Cztery wymiary: sytuacja, problem, konsekwencja, decyzja.',
          'Trzy głębokości: ogólny, konkretny, liczbowy — cel to poziom liczbowy.',
          'Reguły przejścia wynikają z tego, co klient właśnie powiedział.'
        ],
        quiz: {
          q: 'Kiedy przechodzisz z pytania o problem do pytania o konsekwencję?',
          opts: ['Po pierwszym pytaniu', 'Gdy klient użyje słowa wartościującego, np. „uciążliwe”', 'Gdy skończy się czas', 'Gdy klient zapyta o cenę'],
          a: 1,
          why: 'Słowo wartościujące to sygnał, że klient ocenił problem. Wtedy pytanie o koszt ma zaczepienie w jego własnej ocenie.'
        }
      },
      {
        n: '12',
        title: 'Neutralizacja obiekcji metodą 4U',
        lede: 'Cztery kroki, które zamieniają obiekcję w informację: usłysz, uznaj, ustal, uruchom.',
        md: `Obiekcja nie jest atakiem. Jest zdaniem, które klient wypowiada, żeby sprawdzić, czy rozumiesz jego sytuację. Dlatego obiekcji nie zbija się argumentem — neutralizuje się ją w czterech krokach.

## Krok 1 — Usłysz (U1)
Pozwól dokończyć. Nie przerywaj, nie poprawiaj, nie zaczynaj od „tak, ale”. Zapisz w myśli dokładne słowa, bo w nich jest informacja o tym, czego klient się boi. Jeśli obiekcja jest emocjonalna, pierwsza sekunda ciszy obniża temperaturę bardziej niż najlepszy argument.

## Krok 2 — Uznaj (U2)
Uznanie nie znaczy zgoda. To jedno zdanie: „rozumiem, że to jest dla pana ważne” albo „to sensowne pytanie”. Uznanie odbiera obiekcji funkcję walki — klient nie musi już udowadniać, że ma rację.

## Krok 3 — Ustal (U3)
Ustal, co dokładnie znaczy obiekcja. Najczęściej nie wiesz: „za drogo” może znaczyć brak budżetu, brak różnicy wobec tańszej opcji, brak zaufania albo test. Pytanie: „w stosunku do czego?” / „co musiałoby się stać, żeby to przestało być problemem?”.

## Krok 4 — Uruchom (U4)
Dopiero teraz odpowiadasz — jednym argumentem, dopasowanym do tego, co ustaliłeś w U3. Nie trzema. Jeden argument, jedna liczba albo jedna referencja, i sprawdzenie: „czy to rozwiewa wątpliwość?”.

## Przykład w całości
| Krok | Co mówisz |
| U1 | (cisza, klient kończy: „za drogo, konkurent dał 61”) |
| U2 | „Rozumiem, że cena jest tu istotna.” |
| U3 | „W stosunku do oferty za 61 tysięcy — czy to ten sam zakres, z opieką powdrożeniową i reakcją w 48 godzinach?” |
| U4 | „Jeśli zakres jest porównywalny, jestem droższy o 7 tysięcy. Jeśli liczy się przestój, jestem tańszy. Chce pan porównać zakresy na jednej stronie?” |

## Cztery błędy, które psują cały proces
- **Zbijanie**: „no nie, to nieprawda” — uruchamia spór.
- **Natychmiastowa zniżka** — uczy, że cena jest zawsze negocjowalna.
- **Lawina argumentów** — trzy argumenty to trzy rzeczy do odrzucenia.
- **Brak sprawdzenia po odpowiedzi** — nie wiesz, czy obiekcja zniknęła, czy wróciła pod innym słowem.

> Obiekcja, która została uznana, traci 80% swojej siły. Obiekcja, która została zbita, wraca silniejsza i pod innym słowem.`,
        key: [
          '4U: usłysz, uznaj, ustal, uruchom — w tej kolejności.',
          'Uznanie nie jest zgodą; odbiera obiekcji funkcję walki.',
          'Jeden argument dopasowany do ustalonej przyczyny + sprawdzenie, czy obiekcja zniknęła.'
        ],
        quiz: {
          q: 'Klient mówi „za drogo”. Co robisz w kroku U3?',
          opts: ['Podajesz rabat', 'Ustalasz, w stosunku do czego jest drogo', 'Tłumaczysz, że jakość kosztuje', 'Pytasz, jaki ma budżet'],
          a: 1,
          why: 'U3 służy ustaleniu przyczyny. Bez tego odpowiedź w U4 jest strzelaniem: możesz rozwiązać problem, którego klient nie ma.'
        }
      },
      {
        n: '13',
        title: 'Model DSA: diagnoza, sugestia, akceptacja',
        lede: 'Trzy fazy, które porządkują całą rozmowę — i miejsce, w którym najczęściej się ją przeskakuje.',
        md: `Model DSA dzieli rozmowę na trzy fazy o różnych zadaniach. Nazwy są proste, ale kolejność jest nienaruszalna — i to ona jest w nim najważniejsza.

## Faza D — Diagnoza
Cel: zrozumieć sytuację, problem, jego koszt i mapę decyzyjną. Narzędzia: matryca pytań (moduł 11). Zasada: nie mówisz o produkcie. Faza kończy się, gdy potrafisz jednym zdaniem powiedzieć, czego klient chce i co go blokuje — jego słowami.

## Faza S — Sugestia
Cel: zaproponować jedno rozwiązanie dopasowane do diagnozy. Nie katalog, nie trzy warianty — jedna sugestia z uzasadnieniem: „skoro problemem jest X, proponuję Y, bo Z”. Jeśli klient chce wariantów, dopiero wtedy je rozwijasz.

## Faza A — Akceptacja
Cel: uzyskać konkretne zobowiązanie: termin, spotkanie, przesłanie danych, decyzję. To nie jest „domykanie sprzedaży” w sensie nacisku — to sprawdzenie, czy diagnoza i sugestia były trafne. Jeśli klient nie akceptuje, wracasz do D, a nie naciskasz w A.

## Gdzie rozmowa się psuje
Najczęściej w punkcie przejścia D→S. Handlowiec po dwóch pytaniach czuje, że „wie już wszystko”, i zaczyna prezentację. Klient słyszy propozycję, która nie wynika z jego sytuacji, i mówi „muszę to przemyśleć”. To nie obiekcja — to sygnał, że diagnoza była za krótka.

| Sygnał | Co znaczy | Co zrobić |
| „Proszę wysłać ofertę” po 2 minutach | diagnoza nie zaczęła się | „wyślę, ale żeby była trafna, dwa pytania” |
| „Muszę to przemyśleć” po prezentacji | diagnoza była za krótka | wróć do pytania o konsekwencję |
| „Ile to kosztuje?” w fazie D | klient wyprzedza fazę | podaj liczbę i wróć do pytania |

> Kolejność faz jest ważniejsza niż jakość każdej z nich. Doskonała prezentacja po słabej diagnozie przegrywa z przeciętną prezentacją po dobrej.

! Praktyczna zasada: w fazie D mówisz mniej niż połowę czasu. Jeśli w tej fazie przekraczasz 50%, nie diagnozujesz — sprzedajesz na ślepo.`,
        key: [
          'D: diagnoza bez produktu. S: jedna sugestia z uzasadnieniem. A: konkretne zobowiązanie.',
          'Brak akceptacji to sygnał powrotu do diagnozy, nie do nacisku.',
          'W fazie diagnozy mówisz mniej niż połowę czasu.'
        ],
        quiz: {
          q: 'Klient po dwóch minutach mówi „proszę wysłać ofertę”. Co robisz?',
          opts: ['Wysyłasz i dzwonisz za tydzień', 'Mówisz: „wyślę, ale żeby była trafna, mam dwa pytania” i wracasz do diagnozy', 'Proponujesz rabat', 'Kończysz rozmowę'],
          a: 1,
          why: 'Oferta bez diagnozy jest loterią. Jedno zdanie łączy uprzejmość z powrotem do fazy D, bez konfrontacji.'
        }
      },
      {
        n: '14',
        title: 'Sojusz z klientem zamiast walki',
        lede: 'Najbardziej niedoceniany element metody: klient nie jest przeciwnikiem, z którym się dyskutuje.',
        md: `Większość problemów w sprzedaży telefonicznej bierze się z jednego założenia: że rozmowa to wymiana argumentów, w której ktoś wygrywa. W metodzie Mrozowskiego punkt ciężkości jest przeniesiony: **budujesz z klientem sojusz przeciw jego problemowi**.

## Jak brzmi sojusz w praktyce
- Zamiast „nasze rozwiązanie jest najlepsze” → „zobaczmy, czy to u was zadziała”.
- Zamiast „konkurencja jest gorsza” → „porównajmy zakresy, żebyście mieli jasność”.
- Zamiast „musi się pan zdecydować” → „co musi się stać, żeby decyzja była bezpieczna?”.

## Trzy techniki budowania sojuszu
1. **Wspólny wróg.** Nazwij problem, nie osobę: „ten przestój”, „ten raport”, „te poprawki”. Klient i ty stoicie po tej samej stronie stołu.
2. **Oddanie kontroli.** „To wy decydujecie, ja mam dać wam dane do decyzji.” Brzmi jak rezygnacja z wpływu, w praktyce je zwiększa — bo obniża opór.
3. **Jawna uczciwość o słabościach.** „Nie obsługujemy firm poniżej trzech osób — u was to nie problem, ale mówię, żebyście wiedzieli.” Jedno takie zdanie buduje więcej zaufania niż dziesięć zapewnień.

## Sojusz nie znaczy uległość
Sojusz to nie zgadzanie się na wszystko. To znaczy, że kiedy się nie zgadzasz, mówisz to spokojnie i z uzasadnieniem: „nie polecam tego wariantu, bo przy waszej skali się nie zwróci — wolałbym zaproponować mniejszy”. Klient, który usłyszy „nie” z uzasadnieniem, zaczyna ufać twoim „tak”.

| Walka | Sojusz |
| „Proszę pana, to nie tak” | „Rozumiem, sprawdźmy to razem” |
| „Konkurencja nie ma tego” | „Porównajmy, co dokładnie ma konkurencja” |
| „Musi pan teraz zdecydować” | „Co musi się stać, żeby decyzja była bezpieczna?” |

~ Psychologiczny mechanizm: kiedy klient czuje, że nie próbujesz go pokonać, przestaje się bronić. A człowiek, który się nie broni, zaczyna myśleć — i to jest jedyny stan, w którym podejmuje decyzje.

> Najsilniejsza pozycja w rozmowie telefonicznej to ta, w której klient uważa cię za osobę po swojej stronie.

! Uwaga: sojusz buduje się diagnozą, nie uprzejmością. Miły głos bez pytań to nie sojusz, to uprzejmy monolog.`,
        key: [
          'Sojusz: klient i ty przeciw problemowi, nie przeciw sobie.',
          'Trzy techniki: wspólny wróg, oddanie kontroli, jawna uczciwość o słabościach.',
          'Sojusz nie jest uległością — „nie” z uzasadnieniem buduje zaufanie do „tak”.'
        ],
        quiz: {
          q: 'Które zdanie buduje sojusz?',
          opts: ['„Nasze rozwiązanie jest najlepsze na rynku”', '„Nie polecam tego wariantu przy waszej skali — wolałbym mniejszy”', '„Konkurencja ma gorszy serwis”', '„Musi pan zdecydować w tym tygodniu”'],
          a: 1,
          why: 'Odmowa z uzasadnieniem dowodzi, że doradzasz, a nie sprzedajesz za wszelką cenę. To najszybsza droga do zaufania.'
        }
      }
    ]
  });
})();

/* --- figury merytoryczne dopięte do modułów --- */
(function () {
  var A = window.ACADEMY;
  var MAP = {
    '11': ['img/tel-matryca.svg', 'Matryca pytań: wymiary × głębokości.'],
    '12': ['img/tel-4u.svg', '4U — cztery kroki neutralizacji obiekcji.'],
    '13': ['img/tel-proces.svg', 'Trzy bloki rozmowy i proporcja mówienia.'],
  };
  A.parts.forEach(function (p) { p.modules.forEach(function (m) {
    var e = MAP[m.n]; if (!e) return;
    m.blocks = (m.blocks || []).concat([{ t: 'img', src: e[0], alt: e[1], cap: e[1] }]);
  }); });
})();
