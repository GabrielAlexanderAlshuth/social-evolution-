/**
 * Fragen der Kategorie KONFLIKTLÖSUNG (30 Stück: je 10 leicht, mittel, schwer)
 * Aufbau der Felder: siehe js/questions/empathie.js
 */
(function (root, data) {
  if (typeof module === 'object' && module.exports) module.exports = data;
  else (root.SOCIAL_QUESTION_SETS = root.SOCIAL_QUESTION_SETS || []).push(data);
})(typeof globalThis !== 'undefined' ? globalThis : this, {
  category: 'konflikt',
  questions: [
    /* ---------- leicht ---------- */
    {
      id: 'konf-01', difficulty: 1,
      question: 'Auf dem Spielplatz streiten Tommy und sein Freund um die Schaukel. Es wird geschubst. Was tust du?',
      answers: [
        'Ich stoppe das Schubsen und helfe ihnen, sich abzuwechseln – jeder zählt bis 50.',
        '„Wer zuerst da war, darf schaukeln. So ist das nun einmal auf dem Spielplatz.“',
        'Ich lasse sie das unter sich ausraufen, dabei lernen sie am meisten.'
      ],
      correct: 0,
      explanation: 'Zuerst Sicherheit (Schubsen stoppen), dann gemeinsam eine faire Lösung finden. So lernen beide, Konflikte ohne Gewalt zu lösen. Ausraufen lassen kann gefährlich werden.'
    },
    {
      id: 'konf-02', difficulty: 1,
      question: 'Tommy kommt nach Hause: Ein Kind hat ihn gehauen. Er fragt: „Soll ich morgen zurückhauen?“ Was antwortest du?',
      answers: [
        '„Klar, hau zurück. Du musst dir wirklich nicht alles von anderen gefallen lassen.“',
        '„Ach, so etwas passiert halt mal unter Kindern.“',
        '„Sag laut STOPP, geh weg und hol dir Hilfe bei einem Erwachsenen.“'
      ],
      correct: 2,
      explanation: 'Tommy braucht eine klare Strategie, die ihn schützt, ohne Gewalt zu fördern: Grenze setzen, Abstand nehmen, Hilfe holen. Zurückhauen führt oft zu mehr Gewalt, Verharmlosen lässt ihn allein.'
    },
    {
      id: 'konf-03', difficulty: 1,
      question: 'Tommy und seine Schwester streiten lautstark um die Fernbedienung. Was tust du?',
      answers: [
        'Wer am lautesten ist, bekommt sie – Hauptsache, es kehrt endlich wieder Ruhe ein.',
        'Beide erzählen ihre Sicht und machen dann selbst einen fairen Vorschlag.',
        'Ich entscheide immer für die Jüngere, weil sie die Kleinere ist.'
      ],
      correct: 1,
      explanation: 'Wenn beide gehört werden und selbst eine Lösung finden, lernen sie, Konflikte eigenständig zu lösen. Lautstärke zu belohnen fördert Geschrei, einseitige Parteinahme wirkt unfair.'
    },
    {
      id: 'konf-04', difficulty: 1,
      question: 'Tommy ist so wütend, dass er schreit und mit den Fäusten auf den Tisch haut. Wie reagierst du?',
      answers: [
        'Ich bleibe ruhig, helfe ihm, tief durchzuatmen, und wir reden erst danach.',
        'Ich schreie noch lauter zurück, damit er endlich merkt, wer hier im Haus das Sagen hat.',
        'Ich gebe ihm, was er haben will, damit er endlich wieder aufhört.'
      ],
      correct: 0,
      explanation: 'In starker Wut kann niemand klar denken. Erst beruhigen, dann reden – eine der wichtigsten Konfliktregeln. Deine Ruhe ist dabei das Vorbild. Zurückschreien heizt an, Nachgeben belohnt den Ausbruch.'
    },
    {
      id: 'konf-05', difficulty: 1,
      question: 'Tommy (4) bekommt im Supermarkt einen Wutanfall, weil er keine Süßigkeiten bekommt. Alle schauen. Was tust du?',
      answers: [
        'Ich gebe ihm einen Klaps auf den Po, damit er merkt, dass jetzt Schluss ist.',
        'Ich kaufe ihm die Süßigkeiten, damit die Leute endlich aufhören, so zu schauen.',
        'Ich bleibe bei meinem Nein, gehe mit ihm zur Seite und warte, bis er sich beruhigt.'
      ],
      correct: 2,
      penalties: { 0: 5 },
      explanation: 'Ruhig bleiben und konsequent sein hilft am meisten – Wutanfälle gehören in diesem Alter dazu. Nachgeben lehrt: Schreien lohnt sich. Schlagen – auch ein „Klaps“ – ist Gewalt und in Deutschland verboten. Es macht Angst und lehrt, dass Stärkere zuschlagen dürfen.'
    },
    {
      id: 'konf-06', difficulty: 1,
      question: 'Tommy hat beim Fußballspielen das Fenster der Nachbarin beschädigt. Was tust du?',
      answers: [
        'Wir tun einfach so, als wäre nichts gewesen. Es hat ja zum Glück niemand etwas gesehen.',
        'Wir gehen zusammen hin, er entschuldigt sich, und er hilft beim Bezahlen mit.',
        'Ich entschuldige mich allein bei der Nachbarin, und Tommy bleibt zu Hause.'
      ],
      correct: 1,
      explanation: 'Verantwortung übernehmen und wiedergutmachen – so werden Konflikte fair gelöst. Tommy lernt, dass Fehler passieren, man aber dafür einsteht.'
    },
    {
      id: 'konf-07', difficulty: 1,
      question: 'Nach einem Streit murmelt Tommy genervt „Tschuldigung“. Wie reagierst du?',
      answers: [
        '„Hauptsache, du hast es gesagt. Dann ist die Sache jetzt erledigt.“',
        'Er muss zur Strafe zehnmal „Entschuldigung“ auf ein Blatt Papier schreiben.',
        'Ich erkläre: Zu einer echten Entschuldigung gehört, was einem leidtut.'
      ],
      correct: 2,
      explanation: 'Eine ehrliche Entschuldigung benennt den Fehler und zeigt Reue – das versöhnt wirklich. Ein dahingemurmeltes Wort reicht nicht, Strafarbeiten machen Entschuldigungen zur lästigen Pflicht.'
    },
    {
      id: 'konf-08', difficulty: 1,
      question: 'Tommy und sein bester Freund haben sich zerstritten und reden nicht mehr miteinander. Was tust du?',
      answers: [
        '„Such dir doch einfach einen neuen Freund. Es gibt ja genug andere Kinder.“',
        'Ich rufe die Mutter des Freundes an und kläre das Ganze für die beiden.',
        'Ich helfe ihm zu überlegen, was passiert ist und wie er den ersten Schritt machen kann.'
      ],
      correct: 2,
      explanation: 'Du unterstützt Tommy, den Konflikt selbst zu lösen – und auch seine eigene Rolle zu sehen. Freundschaften aufzugeben oder alles für ihn zu regeln, nimmt ihm diese Erfahrung.'
    },
    {
      id: 'konf-09', difficulty: 1,
      question: 'Tommy (5) hat im Kindergarten ein anderes Kind gebissen. Was tust du?',
      answers: [
        'Ich beiße ihn zu Hause auch einmal, damit er selbst merkt, wie weh das tut.',
        'Ich sage klar: „Beißen tut weh, das ist nicht okay“ und wir üben, was er stattdessen tun kann.',
        'Ich sage dazu nichts weiter, in dem Alter beißen Kinder eben manchmal.'
      ],
      correct: 1,
      penalties: { 0: 5 },
      explanation: 'Eine klare Grenze plus eine Alternative (z. B. „Stopp!“ rufen, Hilfe holen) hilft Tommy wirklich. Wegschauen lehrt nichts. Zurückbeißen ist Gewalt gegen ein Kind – es zeigt ihm nur, dass Wehtun erlaubt ist, wenn man größer ist.'
    },
    {
      id: 'konf-10', difficulty: 1,
      question: 'Tommy und seine Schwester streiten jeden Tag, wer vorne im Auto sitzen darf. Was tust du?',
      answers: [
        'Wir machen eine feste Regel: abwechselnd an geraden und ungeraden Tagen.',
        'Wer schneller am Auto ist, darf vorne sitzen.',
        'Ich setze beide nach hinten und schimpfe dann die ganze Fahrt über mit ihnen.'
      ],
      correct: 0,
      explanation: 'Eine klare, faire Regel beendet den Dauerstreit. Ein Wettrennen belohnt den Schnelleren und verlagert den Streit nur. Schimpfen löst das Problem nicht.'
    },

    /* ---------- mittel ---------- */
    {
      id: 'konf-11', difficulty: 2,
      question: 'Du und Tommy (15) streitet über seine Handyzeit. Der Streit wird immer lauter. Was tust du?',
      answers: [
        'Ich setze mich durch, egal wie – ich bin schließlich der Erwachsene hier im Haus.',
        '„Wir sind beide wütend. Lass uns in einer Stunde in Ruhe weiterreden.“',
        'Ich sage gekränkt „Mach doch, was du willst“ und rede nicht mehr mit ihm.'
      ],
      correct: 1,
      explanation: 'Eine Pause verhindert, dass der Streit eskaliert. Danach können beide sachlich reden und gemeinsam Regeln finden – die hält ein Jugendlicher viel eher ein. Machtkampf oder Schweigen beschädigen eure Beziehung.'
    },
    {
      id: 'konf-12', difficulty: 2,
      question: 'Tommy behauptet, seine Schwester habe seinen Stift kaputt gemacht. Sie streitet es ab. Du hast nichts gesehen. Was tust du?',
      answers: [
        'Ich urteile nicht vorschnell, höre beide an und suche eine Lösung.',
        'Ich glaube Tommy, weil er der Ältere ist und es besser wissen sollte.',
        'Ich bestrafe sicherheitshalber beide, dann ist es wenigstens gerecht.'
      ],
      correct: 0,
      explanation: 'Wenn die Schuld unklar ist, hilft der Blick nach vorne: Wie lösen wir das jetzt? So fühlt sich niemand ungerecht behandelt. Vorschnelle Urteile oder Strafen für alle wirken unfair.'
    },
    {
      id: 'konf-13', difficulty: 2,
      question: 'Tommy erzählt, dass er in der Schule seit Wochen ausgelacht und ausgeschlossen wird. Was tust du?',
      answers: [
        '„Ignorier die einfach, dann hören sie bestimmt bald von selbst wieder auf.“',
        'Ich nehme ihn ernst und suche mit ihm das Gespräch mit der Lehrkraft.',
        'Ich stelle die Kinder morgen früh selbst auf dem Schulhof zur Rede.'
      ],
      correct: 1,
      explanation: 'Mobbing ist kein normaler Streit – Tommy braucht Schutz und Erwachsene, die gemeinsam handeln. Ignorieren hilft bei Mobbing selten, eigenmächtiges Eingreifen kann die Lage verschlimmern.'
    },
    {
      id: 'konf-14', difficulty: 2,
      question: 'Tommy (9) hat dich angelogen, und es ist herausgekommen. Du bist sehr wütend. Was tust du?',
      answers: [
        'Ich sperre ihn den ganzen Nachmittag in seinem Zimmer ein, bis er sich entschuldigt.',
        'Ich warte, bis ich ruhiger bin, und spreche dann mit ihm über Vertrauen.',
        '„Dir glaube ich ab jetzt gar nichts mehr, merk dir das gut.“'
      ],
      correct: 1,
      penalties: { 0: 4 },
      explanation: 'In großer Wut trifft man selten gute Entscheidungen – erst durchatmen, dann reden. „Ich glaube dir nie mehr“ nimmt ihm jede Chance, es besser zu machen. Ein Kind einzusperren, macht Angst und verletzt seine Würde – es ist eine schädliche Strafe.'
    },
    {
      id: 'konf-15', difficulty: 2,
      question: 'Tommy und sein Freund wollen beide dasselbe Videospiel spielen, es gibt aber nur einen Controller. Was schlägst du vor?',
      answers: [
        '„Ich stelle einen Timer: Jeder spielt zehn Minuten, dann wird gewechselt.“',
        'Ich nehme den Controller weg – dann spielt eben gar keiner von euch beiden.',
        '„Fällt euch ein Spiel ein, das ihr zu zweit spielen könnt?“'
      ],
      correct: [0, 2],
      explanation: 'Hier waren zwei Antworten richtig: Eine faire Wechselregel oder ein gemeinsames Spiel lösen den Konflikt so, dass beide zufrieden sind. Wegnehmen bestraft beide, statt eine Lösung zu zeigen.'
    },
    {
      id: 'konf-16', difficulty: 2,
      question: 'Tommy (12) hat in der Schule eine Strafe bekommen, die er ungerecht findet. Was tust du?',
      answers: [
        'Ich rufe sofort den Schulleiter an und verlange, dass die Strafe zurückgenommen wird.',
        'Ich höre seine Sicht an und helfe ihm, ruhig mit der Lehrkraft darüber zu sprechen.',
        '„Lehrer haben immer recht. Da gibt es gar nichts zu diskutieren.“'
      ],
      correct: 1,
      explanation: 'Tommy lernt, für sich selbst einzustehen – sachlich und auf dem richtigen Weg. Du nimmst ihn ernst, ohne vorschnell Partei zu ergreifen. Blinder Gehorsam oder dein Alleingang nehmen ihm diese Erfahrung.'
    },
    {
      id: 'konf-17', difficulty: 2,
      question: 'Die Nachbarskinder werfen Tommys Ball immer wieder absichtlich über den Zaun. Was rätst du?',
      answers: [
        '„Wirf ihren Ball doch auch mal weg, dann wissen sie, wie sich das anfühlt.“',
        'Ich verbiete Tommy, weiter mit den Nachbarskindern zu spielen.',
        'Ich ermutige ihn, ihnen klar zu sagen, dass ihn das stört, und biete meine Hilfe an.'
      ],
      correct: 2,
      explanation: 'Tommy lernt, seine Grenze klar zu benennen – und weiß, dass du hinter ihm stehst. Rache verschärft den Streit, ein Kontaktverbot löst ihn nicht.'
    },
    {
      id: 'konf-18', difficulty: 2,
      question: 'Ein Geschwisterstreit wird körperlich: Die Schwester kratzt Tommy am Arm. Was tust du?',
      answers: [
        'Ich trenne beide, versorge den Kratzer und spreche dann mit beiden.',
        'Ich packe die Schwester fest am Arm und schüttele sie, damit sie es kapiert.',
        '„Selbst schuld, Tommy. Du hast sie bestimmt vorher wieder geärgert.“'
      ],
      correct: 0,
      penalties: { 1: 4 },
      explanation: 'Erst trennen und versorgen, dann klären – ohne vorschnell Schuld zu verteilen. Ein Kind fest zu packen und zu schütteln, ist körperliche Gewalt und kann (gerade bei Kleinen) ernsthaft verletzen.'
    },
    {
      id: 'konf-19', difficulty: 2,
      question: 'Tommy hat Ärger mit seinem Fußballtrainer und will deshalb aus dem Verein austreten. Was tust du?',
      answers: [
        '„Dann tritt eben aus. Es gibt doch noch genug andere schöne Sportarten.“',
        'Ich frage, was genau passiert ist, und ob ein Gespräch mit dem Trainer helfen könnte.',
        'Ich rufe den Trainer noch heute Abend an und sage ihm deutlich meine Meinung.'
      ],
      correct: 1,
      explanation: 'Konflikte lassen sich oft im Gespräch lösen – Weglaufen ist selten die beste Lösung. Wenn du ihn unterstützt, selbst mit dem Trainer zu reden, lernt er viel fürs Leben.'
    },
    {
      id: 'konf-20', difficulty: 2,
      question: 'Die kleine Schwester hat Tommys Lego-Burg kaputt gemacht. Tommy beschimpft sie wüst. Was sagst du?',
      answers: [
        '„Sie ist doch noch klein und weiß es nicht besser. Du musst eben mehr Rücksicht nehmen.“',
        '„Du bist sauer, das verstehe ich. Sag ihr, was dich stört – ohne Schimpfwörter.“',
        'Die Schwester darf ab jetzt nie wieder in sein Zimmer, damit Ruhe ist.'
      ],
      correct: 1,
      explanation: 'Tommys Wut ist berechtigt – die Art, sie auszudrücken, aber nicht. Du erkennst sein Gefühl an und zeigst ihm einen besseren Weg. „Sie ist noch klein“ übergeht seinen Ärger.'
    },

    /* ---------- schwer ---------- */
    {
      id: 'konf-21', difficulty: 3,
      question: 'Tommy (13) wird in einem Gruppenchat beleidigt und will mit einer noch gemeineren Nachricht antworten. Was rätst du?',
      answers: [
        '„Gib es ihnen ruhig zurück. Wer so austeilt, muss auch selbst mal einstecken können.“',
        '„Schreib erst mal nichts. Wir machen Screenshots und überlegen, was hilft.“',
        '„Lösch einfach die App, dann musst du das alles gar nicht mehr lesen.“'
      ],
      correct: 1,
      explanation: 'Im Ärger schnell zurückzuschreiben, verschärft Konflikte im Netz. Beweise sichern und gemeinsam überlegen ist klug. Die App zu löschen, beendet das Problem nicht – es läuft dann ohne ihn weiter.'
    },
    {
      id: 'konf-22', difficulty: 3,
      question: 'Tommy und sein Freund streiten heftig. Beide haben ein bisschen recht. Wie hilfst du am besten?',
      answers: [
        'Ich helfe beiden zu sagen, was sie stört und was sie sich vom anderen wünschen.',
        'Ich sage ihnen, wer von beiden mehr recht hat, damit der Streit vorbei ist.',
        'Ich frage: „Was wäre eine Lösung, mit der ihr beide leben könnt?“'
      ],
      correct: [0, 2],
      explanation: 'Hier waren zwei Antworten richtig: Wünsche aussprechen und gemeinsam nach einer Lösung suchen – so lernen Kinder, Konflikte selbst zu lösen. Einen „Gewinner“ zu bestimmen, hinterlässt immer einen Verlierer.'
    },
    {
      id: 'konf-23', difficulty: 3,
      question: 'Tommy (14) kommt zwei Stunden zu spät nach Hause, ohne Bescheid zu geben. Du hattest große Angst. Was tust du?',
      answers: [
        'Ich empfange ihn mit einer Ohrfeige, weil ich mir solche Sorgen gemacht habe.',
        '„Ich hatte riesige Angst um dich. Morgen reden wir in Ruhe über Konsequenzen.“',
        'Ich tue so, als wäre nichts gewesen, damit er sich nicht noch schlechter fühlt.'
      ],
      correct: 1,
      penalties: { 0: 5 },
      explanation: 'Deine Angst zu zeigen, ist ehrlich und wirkt. Über Konsequenzen spricht man besser mit kühlem Kopf. Eine Ohrfeige ist Gewalt – auch aus Angst heraus – und zerstört genau das Vertrauen, das ihn beim nächsten Mal anrufen lässt.'
    },
    {
      id: 'konf-24', difficulty: 3,
      question: 'Du hast Tommy für etwas beschuldigt – später stellt sich heraus, dass es seine Schwester war. Was tust du?',
      answers: [
        'Ich sage nichts mehr dazu und hoffe, dass er es möglichst schnell wieder vergisst.',
        '„Ich habe dich zu Unrecht beschuldigt. Das tut mir leid.“',
        '„Na ja, beim letzten Mal warst du es ja wirklich. Da lag ich doch nahe dran.“'
      ],
      correct: 1,
      explanation: 'Auch Eltern machen Fehler – sich ehrlich zu entschuldigen, ist ein starkes Vorbild. Ausreden oder Schweigen hinterlassen bei Tommy das Gefühl, ungerecht behandelt worden zu sein.'
    },
    {
      id: 'konf-25', difficulty: 3,
      question: 'Tommy (10) und sein Freund haben sich geprügelt. Beide sagen, der andere habe angefangen. Was tust du?',
      answers: [
        'Ich finde heraus, wer angefangen hat, und nur der bekommt eine Strafe.',
        '„Wer angefangen hat, ist jetzt egal. Wie hättet ihr es anders lösen können?“',
        'Ich verbiete Tommy ab sofort jeden weiteren Kontakt zu diesem Freund, auch in der Schule.'
      ],
      correct: 1,
      explanation: 'Die Schuldfrage lässt sich oft nicht klären – und beide haben mitgemacht. Der Blick auf bessere Lösungen hilft für die Zukunft. Ein Kontaktverbot nimmt ihnen die Chance, sich zu versöhnen.'
    },
    {
      id: 'konf-26', difficulty: 3,
      question: 'Tommy (11) darf ein Spiel ab 16 nicht spielen – „alle anderen dürfen es aber!“. Er ist richtig sauer. Was tust du?',
      answers: [
        '„Ich verstehe, dass das ärgerlich ist. Ich erkläre dir, warum ich Nein sage.“',
        '„Na gut, wenn es wirklich alle anderen dürfen, dann darfst du es eben auch.“',
        'Ich schaue mir das Spiel mit ihm an, und wir suchen zusammen eine Alternative.'
      ],
      correct: [0, 2],
      explanation: 'Hier waren zwei Antworten richtig: Verständnis zeigen, die eigene Entscheidung erklären oder gemeinsam eine Alternative suchen – das nimmt Tommy ernst. „Alle dürfen es“ ist kein guter Grund nachzugeben.'
    },
    {
      id: 'konf-27', difficulty: 3,
      question: 'Nach einem Streit brüllt Tommy (15): „Du verstehst gar nichts!“ und knallt die Tür. Was tust du?',
      answers: [
        'Ich brülle zurück: „Mit dir kann man ja auch nicht normal reden, du Idiot!“',
        'Ich lasse ihn in Ruhe und biete später an, noch einmal ohne Geschrei zu reden.',
        'Ich reiße die Tür wieder auf und bestehe darauf, das jetzt und hier sofort zu klären.'
      ],
      correct: 1,
      penalties: { 0: 3 },
      explanation: 'Beide brauchen erst Abstand, dann ist ein ruhiges Gespräch möglich. Sofort nachsetzen eskaliert. Ein Kind zu beleidigen, ist besonders verletzend – und zeigt ihm genau das Verhalten, das du von ihm nicht willst.'
    },
    {
      id: 'konf-28', difficulty: 3,
      question: 'Die Großeltern geben Tommy vor deinen Augen Süßigkeiten, obwohl du es gerade verboten hast. Was tust du?',
      answers: [
        'Ich spreche die Großeltern später unter vier Augen an und erkläre meine Regel.',
        'Ich diskutiere sofort vor Tommy mit ihnen darüber, wer hier eigentlich das Sagen hat.',
        'Ich sage lieber gar nichts, damit es keinen Streit in der Familie gibt.'
      ],
      correct: 0,
      explanation: 'Konflikte zwischen Erwachsenen klärt man besser ohne Kind als Publikum. Ein Streit vor Tommy bringt ihn in einen Loyalitätskonflikt, Schweigen lässt das Problem weiterbestehen.'
    },
    {
      id: 'konf-29', difficulty: 3,
      question: 'Tommy (15) will einen ernsten Streit mit seiner Freundin per Textnachricht klären. Was rätst du?',
      answers: [
        '„Schreib ihr einfach, dass sie übertreibt. Dann muss sie sich bei dir melden.“',
        '„Schwierige Gespräche klappen persönlich oft besser. Triff dich doch mit ihr.“',
        '„Melde dich gar nicht mehr. Wenn sie dich vermisst, kommt sie schon von selbst.“'
      ],
      correct: 1,
      explanation: 'In Textnachrichten fehlen Tonfall und Mimik – Missverständnisse sind vorprogrammiert. Persönlich lässt sich ein Streit besser klären. Schweigen oder Vorwürfe verhärten die Fronten.'
    },
    {
      id: 'konf-30', difficulty: 3,
      question: 'Tommy (12) hat seinen kleinen Bruder geschlagen, weil der ihn ständig provoziert hat. Was tust du?',
      answers: [
        '„Der Kleine hat es ja auch herausgefordert. Das war seine eigene Schuld.“',
        'Ich schlage Tommy auch, damit er am eigenen Leib spürt, wie sich das anfühlt.',
        '„Provozieren ist nicht okay – schlagen aber auch nicht. Was hättest du tun können?“'
      ],
      correct: 2,
      penalties: { 1: 5 },
      explanation: 'Beide Seiten haben sich falsch verhalten – und Tommy braucht Ideen, wie er mit Provokation umgehen kann. Den Bruder zu beschuldigen, rechtfertigt Gewalt. Tommy selbst zu schlagen, ist Gewalt gegen ein Kind und widerspricht genau dem, was er lernen soll.'
    }
  ]
});
