window.ACADEMY = {
  id: 'telefon',
  icon: '☎',
  kicker: 'Telefonowanie',
  title: 'Akademia Telefonowania',
  subtitle: 'Dziewięć kroków rozmowy telefonicznej i osobna część o dzwonieniu do firm. Kurs o tym, jak w 30 sekund nie zostać odrzuconym, jak zadawać pytania, które otwierają rozmowę, i jak zamieniać telefon w konkretny następny krok — zawsze zapisany w kalendarzu.',
  chips: ['9 kroków', 'B2B', 'Bramkarz i sekretarka', 'Follow-up'],
  stats: [{ b: '9', l: 'kroków rozmowy' }, { b: '8', l: 'modułów' }, { b: '30 s', l: 'na otwarcie' }],
  intro: [
    { t: 'p', v: 'Telefon jest najtańszym i najsłabiej wykonanym narzędziem sprzedaży. Nie dlatego, że ludzie nie odbierają — dlatego, że większość rozmów umiera w pierwszych dwudziestu sekundach, zanim padnie jakiekolwiek pytanie o potrzeby.' },
    { t: 'p', v: 'Ten kurs porządkuje rozmowę w dziewięć kroków i dodaje część dedykowaną firmom: kto naprawdę decyduje, jak przejść przez sekretariat i jak mówić do trzech różnych osób w jednej organizacji.' }
  ],
  parts: [
    {
      name: 'Część I — Fundament',
      modules: [
        {
          n: '01',
          title: 'Dziewięć kroków i jeden cel rozmowy',
          lede: 'Cała rozmowa ma jeden mierzalny cel: umówiony następny krok. Reszta to środki.',
          blocks: [
            { t: 'p', v: 'Najczęstszy błąd w telefonowaniu to traktowanie rozmowy jako miejsca sprzedaży. Sprzedaż dzieje się wtedy, gdy klient ma czas, dane i spokój. Telefon ma jedno zadanie: <b>doprowadzić do kolejnego, konkretnego kroku</b> — spotkania, wizji lokalnej, przesłania wyliczeń, rozmowy z decydentem.' },
            { t: 'h', v: 'Mapa dziewięciu kroków' },
            { t: 'tbl', head: ['Krok', 'Nazwa', 'Zadanie'], rows: [
              ['1', 'Otwarcie', 'przedstawienie się w 10 sekundach, bez prezentacji firmy'],
              ['2', 'Uzasadnienie', 'dlaczego dzwonisz właśnie do niego i dlaczego teraz'],
              ['3', 'Zgoda na rozmowę', '„czy mogę zająć 3 minuty?” — mikro-zobowiązanie'],
              ['4', 'Diagnoza', 'pytania o sytuację, problem i koszt problemu'],
              ['5', 'Prezentacja wartości', 'jedna korzyść dopasowana do usłyszanego problemu'],
              ['6', 'Dowód', 'realizacja, liczba, referencja, gwarancja'],
              ['7', 'Obiekcje', 'rozpoznanie i rozbrojenie, nie zbijanie'],
              ['8', 'Domknięcie', 'konkretny termin i konkretna osoba'],
              ['9', 'Follow-up', 'potwierdzenie na piśmie i wpis w CRM']
            ] },
            { t: 'quote', v: 'Jeśli po rozmowie nie masz w kalendarzu daty i godziny, rozmowa się nie odbyła. Miała miejsce tylko wymiana zdań.' },
            { t: 'h', v: 'Przygotowanie w 5 minut' },
            { t: 'ul', v: [
              'nazwa firmy, branża, wielkość (KRS, CEIDG, strona, LinkedIn)',
              'jedno konkretne obserwowalne zdarzenie: nowy oddział, rekrutacja, nowa inwestycja, zmiana dostawcy',
              'hipoteza problemu i jedna liczba, którą możesz podać',
              'imię i rola osoby, do której dzwonisz',
              'jeden pytanie otwierające, przygotowane dosłownie'
            ] },
            { t: 'warn', v: '<b>Nie dzwoń bez kontekstu.</b> „Dzień dobry, chciałbym przedstawić ofertę” to nie otwarcie, to zaproszenie do odmowy. Pierwsze zdanie musi dowodzić, że wiesz, do kogo dzwonisz.' }
          ],
          key: [
            'Cel rozmowy: umówiony następny krok, nie sprzedaż przez telefon.',
            'Dziewięć kroków to szkielet, nie scenariusz do czytania.',
            'Pięć minut przygotowania decyduje o pierwszych trzydziestu sekundach.'
          ],
          quiz: {
            q: 'Co jest sukcesem rozmowy telefonicznej z nowym klientem B2B?',
            opts: ['Klient mówi, że oferta jest ciekawa', 'Umówiony termin spotkania lub wizji lokalnej', 'Wysłanie oferty mailem', 'Klient prosi o oddzwonienie „kiedyś”'],
            a: 1,
            why: 'Konkretna data w kalendarzu to jedyny mierzalny dowód, że rozmowa posunęła sprawę. „Ciekawe” i „wyślijcie ofertę” to uprzejme odroczenia.'
          }
        },
        {
          n: '02',
          title: 'Kroki 1–3: otwarcie w 30 sekund',
          lede: 'Pierwsze trzy zdania decydują, czy w ogóle będzie rozmowa. Jak je zbudować, żeby brzmiały po ludzku, a nie jak skrypt.',
          blocks: [
            { t: 'p', v: 'Klient w pierwszych sekundach odpowiada sobie na trzy pytania: kto to, czego chce i czy to mnie dotyczy. Jeśli choć jedno zostaje bez odpowiedzi, kończy rozmowę. Dlatego otwarcie ma trzy części i mieści się w 30 sekundach.' },
            { t: 'h', v: 'Struktura otwarcia' },
            { t: 'ol', v: [
              '<b>Kto i skąd</b> — imię, nazwisko, firma. Bez „przepraszam, że przeszkadzam”.',
              '<b>Powód konkretny</b> — obserwacja, nie ogólnik: „widziałem, że otwieracie drugi oddział przy Krakowskiej”.',
              '<b>Prośba o zgodę</b> — „czy mogę zająć trzy minuty i zadać dwa pytania? Jeśli to nie temat, odłożę słuchawkę”.'
            ] },
            { t: 'scene', title: 'Dobre i złe otwarcie', lines: [
              { who: 'Źle', cls: 'k', text: 'Dzień dobry, nazywam się... reprezentuję firmę zajmującą się systemami do obsługi zamówień. Mamy kompleksowe rozwiązania dla biznesu, chciałbym przedstawić ofertę...' },
              { who: 'Klient', cls: 'k', text: 'Proszę wysłać mailem. (koniec)' },
              { who: 'Dobrze', cls: 'c', text: 'Dzień dobry, Anna Nowak, Nordis. Dzwonię, bo widziałem, że uruchomiliście drugi oddział przy Krakowskiej — przy takim wolumenie zamówień koszt obsługi zwykle rośnie o 30–40 tysięcy rocznie. Mogę zająć trzy minuty i zadać dwa pytania?' }
            ], note: 'Różnica nie jest w tonie głosu. Jest w tym, czy pierwsze zdanie zawiera coś, czego klient nie wie o sobie samym.' },
            { t: 'h', v: 'Zasady, które ratują otwarcie' },
            { t: 'ul', v: [
              'nie przepraszaj za dzwonienie — przeprosiny zapraszają do zakończenia',
              'nie opowiadaj o firmie (rok założenia, nagrody, misja) — to nikt nie kupuje',
              'nie czytaj skryptu — ucz się struktury, nie zdania po zdaniu',
              'mów wolniej niż normalnie, pierwsze zdanie najwolniej',
              'po prośbie o zgodę zamilknij. Cisza należy do klienta'
            ] },
            { t: 'warn', v: '<b>„Czy mogę zająć 3 minuty?”</b> działa, bo jest prośbą, na którą łatwo powiedzieć tak, a trudno być nieuprzejmym. Ale tylko wtedy, gdy naprawdę zmieścisz się w trzech minutach.' }
          ],
          key: [
            'Trzy części otwarcia: kto, konkretny powód, prośba o zgodę.',
            'Konkretna obserwacja o kliencie waży więcej niż cała prezentacja firmy.',
            'Po pytaniu o zgodę milcz. Cisza to twoje narzędzie, nie wróg.'
          ],
          quiz: {
            q: 'Które zdanie najlepiej pełni rolę „uzasadnienia” w otwarciu?',
            opts: ['„Jesteśmy liderem na rynku systemów dla firm od 2016 roku”', '„Widziałem, że rekrutujecie do drugiej zmiany, co zwykle oznacza wyższy wolumen zamówień”', '„Mamy promocję ważną do końca miesiąca”', '„Chciałbym przedstawić naszą ofertę”'],
            a: 1,
            why: 'Uzasadnienie musi wynikać z obserwacji klienta i prowadzić do hipotezy problemu. Informacje o twojej firmie nie są powodem, dla którego klient ma rozmawiać.'
          }
        }
      ]
    },
    {
      name: 'Część II — Rozmowa',
      modules: [
        {
          n: '03',
          title: 'Kroki 4–5: diagnoza przed prezentacją',
          lede: 'Najczęściej pomijany etap. Bez diagnozy prezentacja jest loterią, a obiekcje nieuniknione.',
          blocks: [
            { t: 'p', v: 'Kolejność jest nienegocjowalna: najpierw pytania, potem wartość. Handlowiec, który w drugiej minucie przechodzi do oferty, sprzedaje losowo. Handlowiec, który najpierw diagnozuje, mówi potem o tym, co klient sam nazwał problemem — i wtedy argument nie wymaga wiary, bo jest odpowiedzią.' },
            { t: 'h', v: 'Cztery pytania, które robią robotę' },
            { t: 'tbl', head: ['Pytanie', 'Co ustawia'], rows: [
              ['„Jak dziś wygląda u was liczba zamówień i koszt ich obsługi?”', 'punkt odniesienia i skalę problemu'],
              ['„Co was w tym najbardziej uwiera — koszt, pewność dostaw, formalności?”', 'hierarchię potrzeb'],
              ['„Ile to kosztuje rocznie, jeśli nic się nie zmieni?”', 'koszt bezczynności'],
              ['„Kto jeszcze patrzy na tę decyzję?”', 'mapę decyzyjną']
            ] },
            { t: 'p', v: 'Czwarte pytanie jest krytyczne w B2B. Jeśli zadajesz je dopiero na końcu, dowiadujesz się o dyrektorze finansowym po trzech tygodniach pracy nad ofertą.' },
            { t: 'psy', v: '<b>Dlaczego to działa:</b> kiedy klient sam wypowiada problem, uruchamia się efekt zaangażowania — jego własne zdanie waży więcej niż twoje. Twoja późniejsza propozycja brzmi jak rozwiązanie jego sprawy, a nie jak reklama.' },
            { t: 'h', v: 'Prezentacja w jednym zdaniu' },
            { t: 'p', v: 'Po diagnozie nie streszczaj oferty. Powiedz jedno zdanie łączące usłyszany problem z konkretnym efektem: „Skoro koszt obsługi to 40 tysięcy rocznie i rośnie, pokażę jedno rozwiązanie, które obniża go o około połowę — i powiem, czego nie obejmuje”.' },
            { t: 'warn', v: '<b>Nie mów wszystkiego.</b> Trzy korzyści to trzy rzeczy do zapomnienia. Jedna korzyść powiązana z wypowiedzianym przez klienta problemem działa lepiej niż lista dziesięciu funkcji.' }
          ],
          key: [
            'Diagnoza przed prezentacją — zawsze, bez wyjątków.',
            'Cztery pytania: skala, hierarchia potrzeb, koszt bezczynności, mapa decyzyjna.',
            'Prezentacja to jedno zdanie wiążące problem z efektem, plus zakres, którego nie obejmuje.'
          ],
          quiz: {
            q: 'Klient mówi: „Koszty nas zabijają, ale najbardziej boimy się przestoju”. Co prezentujesz?',
            opts: ['Pełną ofertę z wszystkimi parametrami', 'Rozwiązanie obniżające koszt z zabezpieczeniem zasilania, w kolejności: przestój, potem koszt', 'Tylko najtańszy wariant', 'Prosisz o spotkanie bez omawiania szczegółów'],
            a: 1,
            why: 'Klient sam ustawił hierarchię: przestój wyżej niż koszt. Prezentacja w tej kolejności dowodzi, że słuchałeś. Odwrotna kolejność brzmi jak sprzedaż katalogowa.'
          }
        },
        {
          n: '04',
          title: 'Kroki 6–7: dowód i obiekcja',
          lede: 'Jak podpierać wartość dowodem i jak traktować obiekcję jako informację, a nie atak.',
          blocks: [
            { t: 'p', v: 'Dowód to nie opinia o twojej firmie. Dowód to fakt, który klient może sprawdzić: nazwa firmy z podobnym profilem, liczba wdrożeń, termin reakcji zapisany w umowie, karta techniczna, wyliczenie z założeniami. Im bardziej konkretny, tym mniej miejsca na „muszę to przemyśleć”.' },
            { t: 'h', v: 'Cztery typy dowodu' },
            { t: 'ul', v: [
              '<b>Referencja imienna</b> — firma z tej samej branży i skali, najlepiej z regionu',
              '<b>Liczba</b> — 1 400 wdrożeń, reakcja w 48 godzin, 12 lat wsparcia',
              '<b>Dokument</b> — umowa, karta techniczna, certyfikat, protokół odbioru',
              '<b>Demonstracja</b> — panel klienta online, zdjęcia z wdrożenia, wideo z pracy zespołu'
            ] },
            { t: 'h', v: 'Obiekcja to informacja, nie atak' },
            { t: 'p', v: 'Pod każdą obiekcją jest pytanie, na które klient boi się zapytać wprost. „Za drogo” znaczy najczęściej „nie widzę różnicy w stosunku do tańszej opcji”. „Muszę pogadać ze wspólnikiem” znaczy „nie mam argumentów, żeby go przekonać”.' },
            { t: 'tbl', head: ['Obiekcja', 'Co naprawdę znaczy', 'Ruch'], rows: [
              ['„Za drogo”', 'brak widocznej różnicy wartości', 'porównaj zakresy, pokaż koszt bezczynności'],
              ['„Wyślijcie ofertę”', 'chce zakończyć rozmowę bez zobowiązania', '„wyślę, ale żeby oferta była trafna, dwa pytania”'],
              ['„Muszę skonsultować”', 'potrzebuje argumentu dla kogoś innego', 'przygotuj jednostronicowe podsumowanie dla tej osoby'],
              ['„Mamy już dostawcę”', 'zmiana musi być opłacalna', 'zapytaj, co musiałoby się stać, żeby rozważyli zmianę']
            ] },
            { t: 'quote', v: 'Obiekcji nie zbija się siłą argumentu. Obiekcję się <b>nazywa</b>, <b>sprawdza</b> i <b>rozbraja</b> pytaniem: „Rozumiem. A gdyby cena była równa — bylibyście zainteresowani?”. Jeśli odpowiedź brzmi „nie”, cena nigdy nie była problemem.' }
          ],
          key: [
            'Dowód = fakt do sprawdzenia, nie opinia o firmie.',
            'Pod każdą obiekcją ukryte jest pytanie, którego klient nie zada wprost.',
            'Test ceny: „gdyby cena była równa, bylibyście zainteresowani?”.'
          ],
          quiz: {
            q: 'Klient mówi „za drogo”. Co robisz w pierwszej kolejności?',
            opts: ['Proponuję rabat', 'Pytam, z czym porównuje i co dokładnie jest w tańszej ofercie', 'Tłumaczę, że jakość kosztuje', 'Wysyłam ofertę na maila'],
            a: 1,
            why: 'Obiekcja cenowa prawie zawsze znaczy „nie widzę różnicy”. Porównanie zakresów pokazuje, czy rozmawiacie o tym samym produkcie. Rabat bez zmiany zakresu obniża cenę i wiarygodność.'
          }
        },
        {
          n: '05',
          title: 'Kroki 8–9: domknięcie i follow-up',
          lede: 'Jak kończyć rozmowę, żeby zostawić po sobie termin, a nie nadzieję.',
          blocks: [
            { t: 'p', v: 'Domknięcie to nie „to jak, przemyśli pan?”. To zaproponowanie konkretnego, małego zobowiązania i sprawdzenie, czy klient je przyjmuje.' },
            { t: 'h', v: 'Trzy formaty domknięcia' },
            { t: 'ul', v: [
              '<b>Termin spotkania:</b> „Mam wolne czwartek 10:00 albo piątek 13:00. Który wpisać?”',
              '<b>Wizja lokalna:</b> „Potrzebuję 40 minut na miejscu, żeby podać realną liczbę. Wtorek rano czy środa po południu?”',
              '<b>Materiał do decyzji:</b> „Wyślę wyliczenie z trzema wariantami. Zadzwonię w poniedziałek o 9:00, żeby omówić różnice — pasuje?”'
            ] },
            { t: 'h', v: 'Krok 9: co robisz w ciągu 15 minut po rozmowie' },
            { t: 'ol', v: [
              'notatka w CRM: problem, liczby, obiekcje, ustalenia, następny krok z datą',
              'mail podsumowujący w trzech punktach i jedno pytanie na końcu',
              'zadanie w kalendarzu na dokładnie umówiony termin',
              'jeśli obiecałeś materiał — wysyłasz go tego samego dnia, nawet wieczorem'
            ] },
            { t: 'warn', v: '<b>Follow-up nie jest nachalnością.</b> Nachalność to dzwonienie bez powodu. Follow-up to dotrzymanie ustalonego terminu. Klient zapamiętuje nie to, jak sprzedajesz, ale czy robisz to, co powiedziałeś.' },
            { t: 'p', v: 'Sekwencja kontaktu, która nie męczy: dzień 0 — rozmowa i mail; dzień 2 — krótka wiadomość z jednym nowym faktem (nie „przypominam”); dzień 7 — telefon z konkretnym pytaniem; dzień 14 — zamknięcie wątku: „odkładam temat, wrócę za kwartał, chyba że coś się zmieni”.' }
          ],
          key: [
            'Domknięcie = propozycja dwóch konkretnych terminów do wyboru.',
            'Piętnaście minut po rozmowie decyduje, czy praca nie poszła na marne.',
            'Follow-up to dotrzymywanie terminów, nie ponaglanie.'
          ],
          quiz: {
            q: 'Który follow-up jest najlepszy po dwóch dniach ciszy?',
            opts: ['„Przypominam o mojej ofercie”', '„Dorzucam jedną liczbę, o którą pan pytał: przy waszym profilu to 41 tys. zł rocznie”', '„Czy podjął pan decyzję?”', 'Ponowny telefon z tym samym otwarciem'],
            a: 1,
            why: 'Follow-up ma wnosić nową wartość. „Przypominam” przenosi ciężar na klienta i brzmi jak windykacja.'
          }
        }
      ]
    },
    {
      name: 'Część III — Firmy (B2B)',
      modules: [
        {
          n: '06',
          title: 'Bramkarz, sekretarka, infolinia',
          lede: 'Pierwsza osoba, która odbiera, nie jest przeszkodą. Jest źródłem informacji i sojusznikiem.',
          blocks: [
            { t: 'p', v: 'W firmach powyżej 20 osób telefon rzadko odbiera decydent. Odbiera recepcja, asystent, pracownik biura. Większość handlowców próbuje ich „ominąć”, a to najgorszy możliwy ruch: ta osoba ma numer bezpośredni, kalendarz i wpływ na to, czy twój mail zostanie przeczytany.' },
            { t: 'h', v: 'Zasady rozmowy z bramkarzem' },
            { t: 'ul', v: [
              'traktuj ją jak klienta, nie jak przeszkodę — imię, spokój, zero presji',
              'pytaj o rolę, nie o nazwisko: „kto u was odpowiada za koszty obsługi?”',
              'nie kłam („dzwonię w sprawie, którą ustalałem z panem X”) — to się zawsze wydaje',
              'proś o pomoc, nie o przełączenie: „pomoże mi pani trafić do właściwej osoby?”',
              'zostaw powód, który da się przekazać w jednym zdaniu'
            ] },
            { t: 'scene', title: 'Scenka: sekretariat', lines: [
              { who: 'Handlowiec', cls: 'c', text: 'Dzień dobry, Anna Nowak. Dzwonię w sprawie kosztów obsługi zamówień — kto u państwa się tym zajmuje?' },
              { who: 'Sekretariat', cls: 'k', text: 'Pan dyrektor techniczny, ale on jest na produkcji.' },
              { who: 'Handlowiec', cls: 'c', text: 'Rozumiem. Żeby nie zawracać mu głowy bez potrzeby — czy wie pani, kto podpisuje umowy z dostawcami systemów: dyrektor operacyjny czy finansowy?' },
              { who: 'Sekretariat', cls: 'k', text: 'Techniczny przygotowuje, finansowy podpisuje. Najlepiej dzwonić po 15:00.' },
              { who: 'Handlowiec', cls: 'c', text: 'Dziękuję, to bardzo pomogło. Zadzwonię po 15:00 i powiem, że pani mnie pokierowała.' }
            ], note: 'Trzy informacje w 40 sekund: kto przygotowuje, kto podpisuje, kiedy dzwonić.' },
            { t: 'warn', v: '<b>Nie pytaj „z kim rozmawiam?”</b> na wejściu — to brzmi jak spis. Zapytaj o rolę i zadanie. Imię samo pojawi się w rozmowie.' }
          ],
          key: [
            'Bramkarz ma dostęp do decydenta i do kalendarza — to sojusznik, nie przeszkoda.',
            'Pytaj o rolę i odpowiedzialność, nie o nazwiska.',
            'Zostaw powód, który da się powtórzyć jednym zdaniem.'
          ],
          quiz: {
            q: 'Najlepsze pytanie do osoby odbierającej telefon w firmie?',
            opts: ['„Z kim rozmawiam?”', '„Kto u was odpowiada za koszty obsługi i kto podpisuje takie umowy?”', '„Czy zastałem dyrektora?”', '„Kiedy dyrektor będzie dostępny?”'],
            a: 1,
            why: 'Pytanie o rolę i podział odpowiedzialności daje mapę decyzyjną i naturalnie prowadzi do właściwej osoby. Pozostałe pytania zamykają rozmowę lub ją spłycają.'
          }
        },
        {
          n: '07',
          title: 'Trzy osoby w jednej firmie',
          lede: 'Użytkownik, decydent i zakupy mają różne interesy. Jedna oferta dla wszystkich trzech nie działa.',
          blocks: [
            { t: 'p', v: 'W B2B rzadko rozmawiasz z „firmą”. Rozmawiasz z ludźmi, którzy mają różne zadania i różne kryteria sukcesu. Ten sam projekt może być dla jednego ulgą, dla drugiego ryzykiem, a dla trzeciego pozycją w budżecie.' },
            { t: 'tbl', head: ['Rola', 'O co naprawdę walczy', 'Co mu pokazać'], rows: [
              ['<b>Użytkownik</b> (kierownik produkcji, technik)', 'spokój, mniej awarii, mniej pracy', 'niezawodność, serwis, szkolenie, prostota obsługi'],
              ['<b>Decydent</b> (właściciel, zarząd)', 'wynik finansowy i ryzyko', 'zwrot, cash flow, odpowiedzialność, referencje'],
              ['<b>Zakupy / finanse</b>', 'procedura, porównywalność, warunki', 'specyfikacja, warunki płatności, komplet dokumentów']
            ] },
            { t: 'h', v: 'Jak prowadzić rozmowę z każdym' },
            { t: 'ul', v: [
              '<b>Użytkownik:</b> pytaj o przestoje i najgorszy dzień w miesiącu. Nie mów o IRR.',
              '<b>Decydent:</b> mów liczbami i ryzykiem. Nie mów o parametrach technicznych.',
              '<b>Zakupy:</b> daj komplet, spójny, z terminami. Nie improwizuj przy stole.'
            ] },
            { t: 'quote', v: 'Jeśli użytkownik nie chce twojego rozwiązania, decydent je zablokuje. Jeśli decydent nie widzi liczby, zakupy je przetargują. Potrzebujesz wszystkich trzech — ale nie w tej samej rozmowie.' },
            { t: 'h', v: 'Kolejność wchodzenia' },
            { t: 'p', v: 'Najlepsza kolejność to użytkownik → decydent → zakupy. Użytkownik daje ci wiedzę o realnym problemie i staje się wewnętrznym sojusznikiem. Z tą wiedzą rozmowa z decydentem jest konkretna. Zakupy dostają na końcu komplet, który już ktoś wewnątrz firmy popiera.' }
          ],
          key: [
            'Trzy role, trzy różne kryteria: spokój, wynik, procedura.',
            'Zacznij od użytkownika — daje wiedzę i poparcie wewnętrzne.',
            'Do zakupów wchodzi się z kompletnym, spójnym pakietem.'
          ],
          quiz: {
            q: 'Rozmawiasz z kierownikiem produkcji. Co go najbardziej interesuje?',
            opts: ['IRR i okres zwrotu', 'Warunki płatności', 'Mniej przestojów i prostota obsługi', 'Rabat wolumenowy'],
            a: 2,
            why: 'Użytkownik ocenia rozwiązanie przez pryzmat swojej codziennej pracy: awarii, obsługi, szkolenia. Liczby zostaw na rozmowę z decydentem.'
          }
        },
        {
          n: '08',
          title: 'Mierniki i dyscyplina telefonowania',
          lede: 'Co liczyć, żeby wiedzieć, czy problem jest w jakości rozmów, czy w ich liczbie.',
          blocks: [
            { t: 'p', v: 'Telefonowanie bez pomiaru to hazard. Ale mierzenie złych rzeczy jest gorsze niż brak pomiaru, bo daje złudzenie kontroli. Poniżej cztery liczby, które naprawdę coś mówią.' },
            { t: 'tbl', head: ['Miernik', 'Co pokazuje', 'Typowy próg'], rows: [
              ['Połączenia nawiązane / próby', 'jakość listy i pory dzwonienia', '25–40%'],
              ['Rozmowy > 90 s / nawiązane', 'jakość otwarcia', '20–30%'],
              ['Umówione kroki / rozmowy > 90 s', 'jakość diagnozy i domknięcia', '15–25%'],
              ['Kroki zrealizowane / umówione', 'jakość kwalifikacji', '60–80%']
            ] },
            { t: 'p', v: 'Każdy z tych czterech stosunków wskazuje na inny element procesu. Jeśli dużo rozmów jest krótkich, problem jest w otwarciu. Jeśli rozmowy są długie, a niewiele kończy się terminem, problem jest w diagnozie albo w domknięciu. Jeśli terminy są, ale klienci nie przychodzą, problem jest w kwalifikacji — umawiasz ludzi, którzy nie mają potrzeby.' },
            { t: 'h', v: 'Dyscyplina bloku telefonicznego' },
            { t: 'ul', v: [
              'dwa bloki po 90 minut dziennie, zawsze o tej samej porze',
              'jeden blok = jedna lista, jedno kryterium, jeden cel',
              'telefon w trybie „nie przeszkadzać”, CRM otwarty, kartka na notatki',
              'po każdym bloku 10 minut na wpisy i follow-upy — inaczej dane są fikcją'
            ] },
            { t: 'warn', v: '<b>Nie oceniaj dnia po liczbie rozmów.</b> 60 nieudanych prób to nie praca, to ćwiczenie odporności. Oceniaj po liczbie umówionych następnych kroków.' },
            { t: 'p', v: 'Ostatnia rzecz, najważniejsza: telefonowanie jest umiejętnością, nie cechą charakteru. Poprawia się przez powtarzanie z informacją zwrotną — nagranie własnej rozmowy i jej odsłuch raz w tygodniu daje więcej niż kolejne szkolenie.' }
          ],
          key: [
            'Cztery stosunki wskazują cztery różne elementy procesu.',
            'Oceniaj dzień po umówionych krokach, nie po liczbie prób.',
            'Jedno nagranie i odsłuch tygodniowo to najszybsza droga do poprawy.'
          ],
          quiz: {
            q: 'Masz dużo rozmów powyżej 90 sekund, ale tylko 4% kończy się terminem. Gdzie szukasz problemu?',
            opts: ['W liście do dzwonienia', 'W otwarciu', 'W diagnozie i domknięciu', 'W liczbie połączeń'],
            a: 2,
            why: 'Otwarcie działa, bo rozmowy trwają. Nie ma efektu w postaci terminu — więc albo nie diagnozujesz potrzeby, albo nie proponujesz konkretnego kroku.'
          }
        }
      ]
    }
  ]
};
