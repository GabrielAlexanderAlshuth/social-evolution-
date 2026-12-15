/**
 * Fragen der Kategorie TEAMFÄHIGKEIT (30 Stück: je 10 leicht, mittel, schwer)
 * Aufbau der Felder: siehe js/questions/empathie.js
 */
(function (root, data) {
  if (typeof module === 'object' && module.exports) module.exports = data;
  else (root.SOCIAL_QUESTION_SETS = root.SOCIAL_QUESTION_SETS || []).push(data);
})(typeof globalThis !== 'undefined' ? globalThis : this, {
  category: 'team',
  questions: [
    /* ---------- leicht ---------- */
    {
      id: 'team-01', difficulty: 1,
      question: 'Beim Fußballtraining will Tommy immer selbst aufs Tor schießen und spielt nie ab. Was sagst du ihm?',
      answers: [
        'Ich erkläre, dass ein Team gemeinsam stärker ist, und lobe ihn für jeden guten Pass.',
        '„Richtig so, du bist sowieso der Beste in der ganzen Mannschaft.“',
        'Ich melde ihn vom Fußball ab, wenn er nicht mit den anderen zusammenspielen kann.'
      ],
      correct: 0,
      explanation: 'Tommy lernt, dass Erfolg im Team entsteht. Lob für das Abspielen verstärkt genau das gewünschte Verhalten. Ihn als „den Besten“ zu feiern, macht ihn zum Einzelkämpfer.'
    },
    {
      id: 'team-02', difficulty: 1,
      question: 'Nach dem Familiengrillen räumen alle auf – nur Tommy will lieber weiterspielen. Was tust du?',
      answers: [
        'Ich lasse ihn ruhig weiterspielen – ohne ihn geht das Aufräumen sowieso viel schneller.',
        'Ich drohe ihm, dass er sonst kein Taschengeld mehr bekommt.',
        'Ich gebe ihm eine feste Aufgabe und bedanke mich danach für seine Hilfe.'
      ],
      correct: 2,
      explanation: 'Eine klare, machbare Aufgabe gibt Tommy das Gefühl, dazuzugehören. Das Dankeschön zeigt, dass sein Beitrag zählt. Drohungen erzeugen Widerstand, Wegschicken lehrt nichts über Gemeinschaft.'
    },
    {
      id: 'team-03', difficulty: 1,
      question: 'Tommy verliert beim Brettspiel und wirft wütend alle Spielfiguren um. Wie reagierst du?',
      answers: [
        'Ich lasse ihn ab sofort einfach immer gewinnen, damit es keinen Streit mehr gibt.',
        'Ich benenne ruhig seinen Ärger und erkläre, dass alle fair bleiben müssen.',
        '„Mit dir spiele ich nie wieder. Du kannst einfach nicht verlieren.“'
      ],
      correct: 1,
      explanation: 'Verlieren lernen ist wichtig für jedes Team. Du zeigst Verständnis für den Frust und setzt trotzdem eine klare Grenze. Immer gewinnen lassen nimmt ihm die Übung.'
    },
    {
      id: 'team-04', difficulty: 1,
      question: 'Tommys Mannschaft hat verloren. Er schimpft: „Nur wegen Ben haben wir verloren!“ Was sagst du?',
      answers: [
        '„Ihr gewinnt und verliert als Team. Was könnt ihr nächstes Mal besser machen?“',
        '„Da hast du recht, Ben hat heute wirklich ziemlich schlecht gespielt.“',
        '„Fußball ist doch nur ein Spiel. Das ist wirklich nicht so wichtig.“'
      ],
      correct: 0,
      explanation: 'In einem Team trägt niemand allein die Schuld. Die Frage nach dem gemeinsamen Verbessern lenkt Tommys Blick nach vorne. Bei Schuldzuweisungen mitzumachen, schadet Ben und dem Teamgeist.'
    },
    {
      id: 'team-05', difficulty: 1,
      question: 'Tommy bekommt im Schul-Theaterstück nur eine kleine Rolle und ist enttäuscht. Wie reagierst du?',
      answers: [
        'Ich beschwere mich bei der Lehrerin, dass er eine größere Rolle verdient hat.',
        '„Wenn du keine Lust hast, musst du ja nicht unbedingt mitmachen.“',
        'Ich zeige Verständnis und erkläre, dass jede Rolle wichtig ist.'
      ],
      correct: 2,
      explanation: 'Ein Theaterstück gelingt nur, wenn alle ihren Teil beitragen – egal wie groß. Tommy lernt, dass sein Beitrag zählt. Beschwerden oder Aufgeben vermitteln das Gegenteil.'
    },
    {
      id: 'team-06', difficulty: 1,
      question: 'Tommy und seine Schwester sollen zusammen einen Kuchen backen, streiten aber, wer was machen darf. Was tust du?',
      answers: [
        'Ich backe den Kuchen lieber allein, dann gibt es wenigstens keinen Streit.',
        'Ich helfe ihnen, die Aufgaben aufzuteilen: einer wiegt ab, einer rührt.',
        'Ich bestimme, dass der Ältere das Sagen hat und die Jüngere ihm hilft.'
      ],
      correct: 1,
      explanation: 'Mit einer fairen Aufgabenverteilung erleben beide, wie Zusammenarbeit funktioniert, und haben am Ende einen gemeinsamen Erfolg. Selbst machen oder einen zum Chef zu machen, verhindert echtes Teamwork.'
    },
    {
      id: 'team-07', difficulty: 1,
      question: 'Tommy hat bei einem Gruppenprojekt einen Fehler gemacht und traut sich nicht, es zu sagen. Was rätst du?',
      answers: [
        '„Schieb es einfach auf jemand anderen, dann bekommst du keinen Ärger.“',
        '„Steh dazu – Fehler zugeben schafft Vertrauen, und ihr könnt ihn gemeinsam lösen.“',
        '„Sag lieber erst einmal gar nichts. Vielleicht merkt es ja keiner.“'
      ],
      correct: 1,
      explanation: 'Ehrlichkeit ist die Basis für Vertrauen im Team. Wer Fehler zugibt, zeigt Verantwortung, und das Team kann gemeinsam eine Lösung finden. Verschweigen oder Abschieben zerstört Vertrauen.'
    },
    {
      id: 'team-08', difficulty: 1,
      question: 'Tommys Mannschaft hat gewonnen. Tommy lacht die Verlierer laut aus. Was tust du?',
      answers: [
        '„Ihr wart einfach besser. Das dürfen die anderen ruhig auch mal merken.“',
        'Ich freue mich mit ihm und erinnere ihn, den anderen fair die Hand zu geben.',
        'Ich sage, dass er sich schämen soll, und gehe sofort ohne Siegerehrung mit ihm nach Hause.'
      ],
      correct: 1,
      explanation: 'Fair gewinnen gehört zum Teamsport wie fair verlieren. Tommy darf sich freuen und gleichzeitig Respekt vor dem Gegner zeigen. Sofortiges Heimgehen nimmt ihm die Chance, es besser zu machen.'
    },
    {
      id: 'team-09', difficulty: 1,
      question: 'Tommy baut mit Freunden ein Lager im Wald. Er will alles allein bestimmen. Was sagst du?',
      answers: [
        '„Gut so, einer muss ja der Chef sein, sonst klappt doch gar nichts.“',
        'Ich sage den anderen Kindern, dass sie einfach auf Tommy hören sollen, weil er die Ideen hat.',
        '„Frag die anderen doch mal nach ihren Ideen. Zusammen wird es noch besser.“'
      ],
      correct: 2,
      explanation: 'Wenn alle ihre Ideen einbringen dürfen, macht das Bauen mehr Spaß – und das Lager wird oft besser. Tommy lernt, dass gute Anführer zuhören.'
    },
    {
      id: 'team-10', difficulty: 1,
      question: 'Tommy (7) will beim Einkaufen tragen helfen, ist aber noch ziemlich langsam. Was tust du?',
      answers: [
        'Ich gebe ihm eine Tüte, die er schafft, und bedanke mich für die Hilfe.',
        '„Lass mal, das geht viel schneller, wenn ich einfach alles selbst trage.“',
        'Ich gebe ihm die schwerste Tasche, damit er lernt, dass Helfen auch anstrengend ist.'
      ],
      correct: 0,
      explanation: 'Wer helfen will, sollte auch helfen dürfen – mit einer Aufgabe, die passt. So wächst die Freude am Mitanpacken. Ablehnen bremst seine Hilfsbereitschaft, Überforderung frustriert.'
    },

    /* ---------- mittel ---------- */
    {
      id: 'team-11', difficulty: 2,
      question: 'Tommy beschwert sich, dass er bei der Gruppenarbeit in der Schule alles allein machen muss. Wie hilfst du?',
      answers: [
        '„Dann mach es eben allein, dann wird es wenigstens richtig gut.“',
        'Wir überlegen, wie er die Aufgaben fair verteilen und das Problem ansprechen kann.',
        'Ich rufe die Eltern der anderen Kinder an und beschwere mich ausführlich über sie.'
      ],
      correct: 1,
      explanation: 'Gute Teamarbeit braucht eine klare Aufgabenverteilung. Wenn Tommy lernt, das selbst anzusprechen, stärkt das seine Teamfähigkeit und sein Selbstvertrauen.'
    },
    {
      id: 'team-12', difficulty: 2,
      question: 'Tommy hat eine tolle Idee für ein Schulprojekt. Die anderen in der Gruppe wollen etwas anderes. Was rätst du?',
      answers: [
        '„Erklär deine Idee gut und hör den anderen zu. Vielleicht passt beides zusammen.“',
        '„Setz dich durch. Deine Idee ist sowieso die beste von allen, das sehen die schon noch.“',
        '„Sag lieber nichts, sonst gibt es nur Streit in der Gruppe.“'
      ],
      correct: 0,
      explanation: 'Teamfähigkeit heißt: die eigene Meinung einbringen und offen für andere bleiben. Oft entstehen die besten Ergebnisse aus kombinierten Ideen.'
    },
    {
      id: 'team-13', difficulty: 2,
      question: 'Ein Mitschüler in Tommys Gruppe arbeitet langsamer. Tommy ist genervt. Was sagst du?',
      answers: [
        '„Dann schmeißt ihn eben aus der Gruppe, wenn er euch alle nur aufhält.“',
        '„Mach seine Aufgaben einfach mit, dann seid ihr wenigstens schneller fertig.“',
        '„Was kann er besonders gut? Wie könnt ihr seine Stärken nutzen?“'
      ],
      correct: 2,
      explanation: 'Jeder Mensch hat Stärken. Ein gutes Team verteilt Aufgaben so, dass jeder sein Bestes geben kann. Ausschließen verletzt, alles übernehmen überfordert Tommy.'
    },
    {
      id: 'team-14', difficulty: 2,
      question: 'Tommy hat im Handballspiel den entscheidenden Wurf verschossen. Auf dem Heimweg ist er ganz still. Was sagst du?',
      answers: [
        '„Den hätte sogar deine kleine Schwester getroffen. Das war echt peinlich.“',
        '„Ärgerlich, oder? Ohne deine Tore vorher wärt ihr gar nicht so weit gekommen.“',
        '„Morgen trainieren wir zusammen, bis du wirklich jeden einzelnen Wurf triffst.“'
      ],
      correct: 1,
      penalties: { 0: 3 },
      explanation: 'Du erkennst den Frust an und erinnerst ihn an seinen Beitrag fürs Team. Sofortiges Extra-Training setzt ihn unter Druck. Ihn nach einer Niederlage zu verspotten, ist besonders verletzend und kann ihm die Freude am Sport nehmen.'
    },
    {
      id: 'team-15', difficulty: 2,
      question: 'In Tommys Gruppe streiten zwei Kinder darum, wer das Plakat vor der Klasse vorstellen darf. Was rätst du Tommy?',
      answers: [
        '„Schlag doch vor, dass jeder einen Teil vorstellt.“',
        '„Dann präsentierst eben du selbst, dann ist der ganze Streit erledigt.“',
        '„Ihr könntet losen – oder euch abwechseln: diesmal der eine, nächstes Mal der andere.“'
      ],
      correct: [0, 2],
      explanation: 'Hier waren zwei Antworten richtig: Aufteilen oder ein faires Verfahren wie Losen und Abwechseln lösen den Streit für alle. Wenn Tommy sich selbst nach vorne drängt, fühlen sich beide übergangen.'
    },
    {
      id: 'team-16', difficulty: 2,
      question: 'Tommy will im Sportverein immer nur mit seinen zwei besten Freunden in ein Team. Was sagst du?',
      answers: [
        '„Das ist doch verständlich. Mit Freunden spielt es sich am besten.“',
        '„Mit neuen Mitspielern lernst du auch neue Tricks. Probier es doch mal aus.“',
        'Ich bitte den Trainer, Tommy ab sofort nie mehr mit seinen Freunden in ein Team zu stecken.'
      ],
      correct: 1,
      explanation: 'Freunde sind wichtig – aber Teamfähigkeit zeigt sich gerade mit neuen Leuten. Eine Ermutigung wirkt besser als ein Zwang über den Trainer.'
    },
    {
      id: 'team-17', difficulty: 2,
      question: 'Die Familie plant einen Ausflug. Jeder will etwas anderes, Tommy schmollt. Was tust du?',
      answers: [
        'Tommy darf allein entscheiden, damit er endlich wieder gute Laune hat.',
        'Ich entscheide einfach allein, wohin es geht – sonst diskutieren wir noch ewig.',
        'Jeder nennt seinen Wunsch, und wir suchen einen Plan, bei dem für alle etwas dabei ist.'
      ],
      correct: 2,
      explanation: 'Wenn alle gehört werden und der Plan etwas für jeden enthält, fühlen sich alle als Teil der Familie. Schmollen zu belohnen oder alles allein zu entscheiden, schwächt das Miteinander.'
    },
    {
      id: 'team-18', difficulty: 2,
      question: 'Tommy hat bei der Gruppenarbeit viel geleistet, aber ein anderes Kind bekommt das ganze Lob. Was sagst du?',
      answers: [
        '„Das ärgert dich. Ich habe gesehen, wie viel du beigetragen hast.“',
        '„Sag der Lehrerin morgen gleich, dass eigentlich du die ganze Arbeit gemacht hast.“',
        '„Lob ist doch egal, Hauptsache, ihr habt am Ende eine gute Note bekommen.“'
      ],
      correct: 0,
      explanation: 'Tommys Ärger ist berechtigt – deine Anerkennung tut ihm gut. Die anderen schlechtzumachen, schadet dem Team. „Lob ist egal“ übergeht sein Gefühl.'
    },
    {
      id: 'team-19', difficulty: 2,
      question: 'Beim gemeinsamen Kochen verschüttet Tommy (8) die ganze Milch. Was sagst du?',
      answers: [
        '„Typisch! Du machst wirklich alles kaputt, was du anfasst.“',
        '„Hoppla! Holst du einen Lappen? Dann machen wir weiter.“',
        '„Setz dich lieber hin und schau zu. Ich mache den Rest jetzt allein.“'
      ],
      correct: 1,
      penalties: { 0: 3 },
      explanation: 'Missgeschicke passieren – gemeinsam aufwischen und weitermachen zeigt: Wir sind ein Team. Ihn wegzuschicken, nimmt ihm die Freude. „Du machst alles kaputt“ ist ein verletzendes Pauschalurteil, das sein Selbstvertrauen beschädigt.'
    },
    {
      id: 'team-20', difficulty: 2,
      question: 'Tommy soll im Schulprojekt der „Zeitwächter“ sein und findet die Aufgabe langweilig. Was sagst du?',
      answers: [
        '„Dann tausch doch heimlich mit jemandem, der dir eine spannendere Rolle gibt.“',
        '„Ohne Zeitwächter wird eure Gruppe nicht fertig. Das ist eine wichtige Aufgabe.“',
        '„Ich sage der Lehrerin, dass du eine spannendere Aufgabe brauchst.“'
      ],
      correct: 1,
      explanation: 'Jede Rolle trägt zum Erfolg bei – auch die unscheinbare. Wenn Tommy das erkennt, übernimmt er sie mit mehr Überzeugung. Heimliches Tauschen oder dein Eingreifen untergraben die Absprachen der Gruppe.'
    },

    /* ---------- schwer ---------- */
    {
      id: 'team-21', difficulty: 3,
      question: 'Tommy (13) ist Kapitän und will einen schwächeren Spieler nie aufstellen, um zu gewinnen. Was sagst du?',
      answers: [
        '„Als Kapitän musst du vor allem an den Sieg denken. Das ist nun mal deine Aufgabe.“',
        '„Wie fühlt sich jemand, der nie spielen darf? Und wie kann er besser werden?“',
        '„Lass ihn ruhig mitspielen, aber sorgt dafür, dass er den Ball möglichst selten bekommt.“'
      ],
      correct: 1,
      explanation: 'Ein guter Kapitän denkt an das ganze Team, nicht nur an das nächste Ergebnis. Wer nie spielt, kann sich nicht verbessern und verliert die Lust. Ihn nur zum Schein mitspielen zu lassen, ist unfair.'
    },
    {
      id: 'team-22', difficulty: 3,
      question: 'In Tommys Lerngruppe macht ein Kind nie mit. Tommy will es sofort der Lehrerin melden. Was rätst du?',
      answers: [
        '„Frag ihn zuerst selbst, ob etwas los ist. Vielleicht gibt es einen Grund.“',
        '„Lasst ihn einfach links liegen. Wer nicht mitmacht, gehört eben nicht dazu.“',
        '„Sprecht es als Gruppe freundlich an – und wenn das nichts bringt, dann mit der Lehrerin.“'
      ],
      correct: [0, 2],
      explanation: 'Hier waren zwei Antworten richtig: Erst das direkte Gespräch suchen, dann – falls nötig – Hilfe holen. Vielleicht steckt hinter dem Rückzug ein Problem. Ausgrenzen macht es nur schlimmer.'
    },
    {
      id: 'team-23', difficulty: 3,
      question: 'Tommy (11) wurde bei einer Gruppenarbeit überstimmt und will jetzt gar nicht mehr mitmachen. Was sagst du?',
      answers: [
        '„Verständlich. Wenn sie dich nicht ernst nehmen, musst du auch nicht mitarbeiten.“',
        '„Mach heimlich dein eigenes Projekt und gib das einfach bei der Lehrerin ab.“',
        '„Frustrierend! Trotzdem gehört Mitmachen dazu – nächstes Mal klappt es vielleicht.“'
      ],
      correct: 2,
      explanation: 'Überstimmt zu werden ist ärgerlich, gehört aber zur Teamarbeit. Du erkennst seinen Frust an und ermutigst ihn, dabeizubleiben. Rückzug oder ein Alleingang schaden ihm und der Gruppe.'
    },
    {
      id: 'team-24', difficulty: 3,
      question: 'Tommy kommt vom Fußballturnier nach Hause. Welche Frage stärkt am meisten seinen Teamgeist?',
      answers: [
        '„Wie viele Tore hast du heute geschossen? Warst du wieder der Beste auf dem Platz?“',
        '„Wie hat eure Mannschaft zusammengespielt? Was hat am meisten Spaß gemacht?“',
        '„Habt ihr gewonnen? Sonst war der ganze lange Tag ja eigentlich umsonst.“'
      ],
      correct: 1,
      explanation: 'Unsere Fragen zeigen Kindern, was uns wichtig ist. Fragst du nach dem Zusammenspiel, lernt Tommy: Das Team zählt. Fragen nur nach eigenen Toren oder dem Ergebnis setzen andere Schwerpunkte.'
    },
    {
      id: 'team-25', difficulty: 3,
      question: 'Beim Staffellauf ist Tommy (10) gestolpert – sein Team hat deshalb verloren. Andere Eltern schauen zu. Was tust du?',
      answers: [
        'Ich schimpfe laut vor allen, damit er lernt, sich nächstes Mal besser zu konzentrieren.',
        'Ich erkläre den anderen Eltern schnell, dass Tommy heute leider etwas krank ist.',
        'Ich warte, bis er zu mir kommt, und sage ihm, dass ich stolz auf seinen Einsatz bin.'
      ],
      correct: 2,
      penalties: { 0: 4 },
      explanation: 'Tommy fühlt sich ohnehin schlecht – jetzt braucht er Rückhalt. Ausreden vor anderen lehren ihn, Fehler zu verstecken. Ihn vor allen laut auszuschimpfen, ist eine öffentliche Demütigung und kann ihm die Lust am Sport dauerhaft nehmen.'
    },
    {
      id: 'team-26', difficulty: 3,
      question: 'Tommy beschwert sich, dass er im Haushalt mehr helfen muss als sein jüngerer Bruder. Was tust du?',
      answers: [
        'Wir schreiben zusammen einen Plan, in dem jeder passende Aufgaben bekommt.',
        '„Du bist älter, also musst du eben auch mehr machen. Punkt, aus, fertig.“',
        'Ich nehme ihm ein paar Aufgaben ab und mache sie selbst, damit er Ruhe gibt.'
      ],
      correct: 0,
      explanation: 'Ein gemeinsamer Plan macht die Verteilung sichtbar und fair – jeder nach seinen Möglichkeiten. So fühlt sich Tommy ernst genommen. Machtwort oder Nachgeben lösen das Gerechtigkeitsproblem nicht.'
    },
    {
      id: 'team-27', difficulty: 3,
      question: 'In Tommys Klasse wird ein Klassensprecher gewählt. Tommy will seinen besten Freund wählen, obwohl ein anderes Kind besser geeignet wäre. Was sagst du?',
      answers: [
        '„Freunde muss man immer unterstützen, egal worum es eigentlich geht.“',
        '„Überleg mal, wer die Klasse am besten vertritt. Du entscheidest frei.“',
        '„Wähl lieber das andere Kind, sonst bin ich wirklich enttäuscht von dir.“'
      ],
      correct: 1,
      explanation: 'Eine gute Wahl denkt an das Wohl der ganzen Klasse. Du regst Tommy zum Nachdenken an, lässt ihm aber die freie Entscheidung. Druck („sonst bin ich enttäuscht“) gehört nicht in eine Wahl.'
    },
    {
      id: 'team-28', difficulty: 3,
      question: 'Tommy (14) soll mit einem Mitschüler ein Referat halten. Der Mitschüler meldet sich seit Tagen nicht. Was rätst du?',
      answers: [
        '„Schreib ihm noch einmal freundlich und schlag einen festen Termin vor.“',
        '„Mach das Referat allein und erwähne ihn bei der Präsentation einfach nicht mehr.“',
        '„Sprich ihn morgen in der Schule direkt an – vielleicht ist bei ihm etwas los.“'
      ],
      correct: [0, 2],
      explanation: 'Hier waren zwei Antworten richtig: Ein freundlicher, konkreter Vorschlag oder das direkte Gespräch geben dem Mitschüler eine Chance. Ihn einfach auszuschließen, ist unfair – vielleicht hat er gerade Probleme.'
    },
    {
      id: 'team-29', difficulty: 3,
      question: 'Tommy hilft unaufgefordert beim Wäschesortieren – leider völlig falsch. Was sagst du?',
      answers: [
        'Ich sortiere die Wäsche später heimlich neu, damit er sich nicht schlecht fühlt.',
        '„Danke für deine Hilfe! Ich zeig dir, wie wir die Farben trennen.“',
        '„Das ist leider völlig falsch. Lass es lieber, wenn du es noch nicht kannst.“'
      ],
      correct: 1,
      explanation: 'Seine Hilfsbereitschaft verdient Dank – und mit einer kurzen Erklärung kann er es beim nächsten Mal richtig machen. Heimlich neu sortieren nimmt ihm die Lernchance, Kritik bremst seine Bereitschaft.'
    },
    {
      id: 'team-30', difficulty: 3,
      question: 'Tommy (15) organisiert im Schülerteam ein Schulfest mit. Er kommt erschöpft heim und will alles hinschmeißen. Was sagst du?',
      answers: [
        '„Dann hör eben auf. Das musst du dir wirklich nicht antun.“',
        'Ich frage, was ihn so erschöpft, und wir überlegen, welche Aufgaben er abgeben kann.',
        '„Durchhalten! Wer einmal aufgibt, gibt immer auf – das weißt du doch.“'
      ],
      correct: 1,
      explanation: 'Im Team darf man um Hilfe bitten und Aufgaben verteilen – das ist kein Versagen. Sofortiges Aufgeben lässt das Team hängen, blindes Durchhalten führt zu Überlastung.'
    }
  ]
});
