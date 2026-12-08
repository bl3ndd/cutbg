---
title: Jak podpisać PDF i czym naprawdę jest podpis narysowany ręcznie
updated: 2026-11-13
---

### Jak tu działa podpisywanie

1. **Upuść PDF.** Narzędzie policzy strony i od razu wybierze **ostatnią stronę**, bo tam zwykle są linie na podpis.
2. **Narysuj podpis** w białym polu myszką, gładzikiem, palcem albo rysikiem. **Wyczyść** kasuje go, żebyś mógł spróbować jeszcze raz.
3. **Wybierz stronę**, a potem **miejsce**: na dole po prawej (domyślnie), na dole po lewej, na górze po prawej albo na górze po lewej.
4. **Ustaw rozmiar** suwakiem.
5. Kliknij **Wstaw podpis** i pobierz `signed.pdf`.

Podpis jest rysowany ciemnym tuszem na **przezroczystym tle**, więc leży na liniach, pieczątkach czy wydrukowanym nazwisku bez białej ramki dookoła.

### Położenie w dokładnych liczbach

- **Tylko narożniki**, z odstępem 24 punktów (około 8,5 mm, czyli ⅓ cala) od krawędzi. Nie przeciągniesz podpisu na konkretną linię. Jeśli linia na podpis jest na środku strony, to narzędzie w nią nie trafi.
- **Rozmiar** wynosi od 12% do 50% szerokości strony, domyślnie 28%. Na stronie US Letter 28% to około 2,4 cala szerokości, a na A4 około 5,9 cm.
- **Wysokość to jedna trzecia szerokości**, bo wstawiane jest całe pole do rysowania, razem z pustym miejscem. Jeśli podpiszesz się drobno w jednym rogu pola, podpis wyjdzie mały i przesunięty. Wypełnij pole.
- **Strony obrócone i przycięte są obsługiwane.** Położenie liczy się według strony tak, jak widzisz ją w czytniku, więc na poziomym albo obróconym skanie podpis i tak ląduje prosto w wybranym narożniku.

### Podpis na kilku stronach albo kilka osób

Każde przejście wstawia jeden podpis na jednej stronie. Żeby parafować każdą stronę albo dodać drugą osobę podpisującą, podpisz raz, wczytaj `signed.pdf` z powrotem i powtórz. Każde przejście dodaje podpis na wierzchu poprzednich.

Nie ma podpisu pisanego z klawiatury, pola daty ani pola tekstowego. Jeśli potrzebujesz daty obok nazwiska, uczciwe obejście to wpisać ją ręcznie w polu do rysowania razem z podpisem.

### Czym narysowany podpis jest w sensie prawnym, a czym nie

To proste wyjaśnienie, a nie porada prawna.

**Czym jest: podpisem elektronicznym w potocznym, prawnym sensie.** W USA ustawa ESIGN mówi, że podpisowi ani umowie „nie można odmówić skutków prawnych … wyłącznie dlatego, że mają postać elektroniczną” w transakcjach w handlu międzystanowym lub zagranicznym. Definiuje podpis elektroniczny szeroko: dźwięk, symbol lub proces dołączony do zapisu i „wykonany lub przyjęty przez osobę z zamiarem złożenia podpisu”. Narysowany obraz podpisu umieszczony w PDF-ie mieści się w tej definicji. W UE rozporządzenie eIDAS (art. 25) mówi, że podpisowi elektronicznemu nie można odmówić mocy dowodowej tylko dlatego, że jest elektroniczny albo że nie jest podpisem najwyższego, „kwalifikowanego” poziomu.

**Czym nie jest:**

- **Nie jest podpisem cyfrowym.** Nie ma certyfikatu, plomby chroniącej przed zmianami ani historii zapisującej, kto i kiedy podpisał. Każdy z edytorem PDF mógłby później zmienić dokument albo skopiować obraz podpisu, a w pliku nic by tego nie zdradziło.
- **W UE nie jest automatycznie równoważny podpisowi odręcznemu na papierze.** Taki status z mocy prawa ma tylko *kwalifikowany* podpis elektroniczny, złożony certyfikowanym urządzeniem lub u certyfikowanego dostawcy. Prosty podpis jak ten jest dopuszczalny jako dowód, ale o jego wadze decyduje sąd.
- **Nie wszędzie jest akceptowany.** Sama ustawa ESIGN wyłącza m.in. testamenty i trusty testamentowe, adopcję, rozwód i inne sprawy z prawa rodzinnego, dokumenty sądowe oraz niektóre zawiadomienia, np. o przejęciu nieruchomości, eksmisji czy odcięciu mediów. Banki, urzędy i notariusze też często mają własne zasady.

W praktyce narysowany podpis wystarcza do tego, co podpisuje większość ludzi: umów najmu, NDA, umów z freelancerami, formularzy szkolnych i kadrowych, potwierdzeń dostawy. Gdy druga strona prosi o „podpis cyfrowy”, „podpis kwalifikowany” albo podpisanie przez konkretną platformę, użyj tego, o co prosi.

### PDF-y, które już są podpisane

Przy zapisie narzędzie przebudowuje plik. Jeśli PDF ma już podpis **oparty na certyfikacie** (taki, przy którym Acrobat pokazuje pasek „podpisany, wszystkie podpisy są ważne”), dodanie narysowanego podpisu zwykle sprawi, że tamten podpis będzie widoczny jako nieważny lub zmieniony. Zapytaj nadawcę, jak chce, żebyś kontrasygnował dokument. PDF-y chronione hasłem są odrzucane od razu, z informacją, jak zrobić odblokowaną kopię.

### Twój prawdziwy podpis tuszem zamiast rysowanego

Niektórzy wolą użyć podpisu, który składają na papierze, niż rysować go myszką. Zdjęcie podpisu możesz zamienić w czysty obraz:

1. Podpisz się ciemnym długopisem na zwykłej białej kartce i zrób zdjęcie z bliska, przy równym świetle, bez cienia od telefonu.
2. Przepuść zdjęcie przez [Usuń tło z obrazu](/remove-background). Dostaniesz PNG bez papieru (zapisany z dopiskiem `-nobg`). Zanim na nim polegasz, powiększ go i sprawdź cienkie kreski i końcówki liter. Usuwanie tła jest dostrojone do zdjęć, a cienkie linie długopisu to najtrudniejszy przypadek.
3. Wyrównaj brzegi w [Przytnij obraz](/crop-image).

Narzędzie Podpisz PDF **nie przyjmuje jeszcze wgranego obrazu podpisu**, tylko narysowany. Przezroczysty PNG i tak przyda się wszędzie, gdzie można wstawić obraz: w Wordzie, Google Docs, stopkach maili albo programach PDF, które przyjmują obraz podpisu. Na Macu Podgląd potrafi też przechwycić podpis tuszem bezpośrednio: otwórz pasek narzędzi oznaczania, kliknij **Podpis**, wybierz **Kamera** i przyłóż podpisaną kartkę do kamery.

### Powiązane narzędzia

- Ponumeruj strony umowy przed podpisaniem: [Dodawanie numerów stron do PDF](/add-page-numbers)
- Usuń strony, które nie powinny z nią wyjść: [Usuwanie stron PDF](/delete-pdf-pages)
- Połącz podpisane strony z załącznikami: [Połącz PDF](/merge-pdf)
