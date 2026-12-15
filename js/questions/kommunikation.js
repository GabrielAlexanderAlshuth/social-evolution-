/**
 * Fragen der Kategorie KOMMUNIKATION (30 Stück: je 10 leicht, mittel, schwer)
 * Aufbau der Felder: siehe js/questions/empathie.js
 */
(function (root, data) {
  if (typeof module === 'object' && module.exports) module.exports = data;
  else (root.SOCIAL_QUESTION_SETS = root.SOCIAL_QUESTION_SETS || []).push(data);
})(typeof globalThis !== 'undefined' ? globalThis : this, {
  category: 'kommunikation',
  questions: [
    /* ---------- leicht ---------- */
    {
      id: 'kom-01', difficulty: 1,
      question: 'Beim Abendessen redet Tommy ständig dazwischen, wenn andere erzählen. Wie reagierst du?',
      answers: [
        'Ich rede einfach lauter weiter, damit die anderen mich trotzdem noch gut verstehen.',
        '„Halt endlich mal den Mund, jetzt reden die anderen!“',
        'Ich erkläre: „Einer spricht, die anderen hören zu“ und lobe ihn, wenn er wartet.'
      ],
      correct: 2,
      explanation: 'Klare Gesprächsregeln und Lob für das gewünschte Verhalten helfen Tommy, Zuhören zu üben. Lauter werden zeigt ihm, dass sich der Lauteste durchsetzt, und Anschreien verletzt.'
    },
    {
      id: 'kom-02', difficulty: 1,
      question: 'Tommy erzählt dir begeistert von seinem neuen Videospiel. Du bist gerade sehr müde. Was tust du?',
      answers: [
        'Ich nicke immer wieder freundlich und schaue nebenbei noch kurz auf mein Handy.',
        '„Ich bin gerade sehr müde. Erzählst du es mir nach dem Essen in Ruhe?“',
        '„Ach, diese Spiele interessieren mich wirklich überhaupt nicht.“'
      ],
      correct: 1,
      explanation: 'Ehrlich sagen, wie es dir geht, und trotzdem Interesse zeigen – das ist gute Kommunikation. Halbherziges Zuhören merkt Tommy sofort, und offenes Desinteresse kränkt ihn.'
    },
    {
      id: 'kom-03', difficulty: 1,
      question: 'Tommys Zimmer ist wieder voller Spielsachen auf dem Boden. Welche Aussage ist am hilfreichsten?',
      answers: [
        '„Du bist so ein Chaot! Immer das Gleiche mit dir und deinem Zimmer!“',
        '„Ich ärgere mich, wenn ich über Spielsachen stolpere. Räumst du sie bitte weg?“',
        'Ich räume selbst auf und beschwere mich danach bei der ganzen Familie über ihn.'
      ],
      correct: 1,
      explanation: 'Das ist eine „Ich-Botschaft“: Du beschreibst dein Gefühl und deinen Wunsch, statt Tommy als Person anzugreifen. So kann er zuhören, ohne sich zu verteidigen.'
    },
    {
      id: 'kom-04', difficulty: 1,
      question: 'Tommy benutzt ein Schimpfwort, das er von älteren Kindern gehört hat. Wie reagierst du?',
      answers: [
        'Ich frage, ob er weiß, was es bedeutet, und erkläre, warum es verletzt.',
        'Ich lache darüber, weil es aus seinem Kindermund einfach so lustig klingt.',
        'Ich wasche ihm zur Strafe den Mund mit Seife aus, damit er es nie wieder sagt.'
      ],
      correct: 0,
      penalties: { 2: 4 },
      explanation: 'Oft wissen Kinder gar nicht, was ein Wort bedeutet. Erklären wirkt besser als Schimpfen. Den Mund mit Seife auswaschen ist eine demütigende und körperlich verletzende Strafe – sie macht Angst, aber lehrt nichts.'
    },
    {
      id: 'kom-05', difficulty: 1,
      question: 'Tommy will dir etwas Wichtiges erzählen, stockt aber und sucht nach Worten. Was tust du?',
      answers: [
        'Ich beende seine Sätze einfach für ihn, dann geht es für uns beide schneller.',
        'Ich schaue ihn an, warte geduldig und sage: „Lass dir ruhig Zeit.“',
        '„Jetzt komm doch mal auf den Punkt, ich habe nicht ewig Zeit.“'
      ],
      correct: 1,
      explanation: 'Geduld und Blickkontakt zeigen Tommy: Du bist mir wichtig. So traut er sich, auch Schwieriges auszusprechen. Wer Sätze vorwegnimmt oder drängelt, nimmt ihm das Wort.'
    },
    {
      id: 'kom-06', difficulty: 1,
      question: 'Tommy fragt: „Warum ist der Himmel eigentlich blau?“ – und du weißt es nicht genau. Was sagst du?',
      answers: [
        '„Frag nicht immer so viel, das weiß doch jeder.“',
        'Ich erfinde schnell eine Antwort, die irgendwie gut und überzeugend klingt.',
        '„Gute Frage! Ich weiß es nicht genau – lass es uns zusammen nachschauen.“'
      ],
      correct: 2,
      explanation: 'Ehrlichkeit ist ein starkes Vorbild: Auch Erwachsene wissen nicht alles. Gemeinsam nachschauen zeigt, dass Fragen erwünscht sind. Erfundenes untergräbt dein Vertrauen.'
    },
    {
      id: 'kom-07', difficulty: 1,
      question: 'Du hast Tommy versprochen, heute mit ihm Fahrrad zu fahren, musst aber doch arbeiten. Was sagst du?',
      answers: [
        '„Tut mir leid, ich hatte es versprochen. Verschieben wir es auf Samstag?“',
        'Ich sage lieber nichts und hoffe, dass er das Versprechen schon vergessen hat.',
        '„Das Leben ist nun mal kein Wunschkonzert, mein Lieber. Arbeit geht eben vor.“'
      ],
      correct: 0,
      explanation: 'Versprechen sind wichtig. Wenn du eines nicht halten kannst, entschuldige dich und biete einen neuen Termin an. So lernt Tommy, dass man sich auf dich verlassen kann.'
    },
    {
      id: 'kom-08', difficulty: 1,
      question: 'Tommy erzählt dir von seinem Tag. Du merkst plötzlich, dass du kaum zugehört hast. Was tust du?',
      answers: [
        'Ich sage einfach „Aha, schön“ und hoffe, dass er es gar nicht bemerkt hat.',
        '„Entschuldige, ich war abgelenkt. Erzählst du es mir bitte noch einmal?“',
        '„Das kannst du mir später erzählen, jetzt passt es mir gerade nicht so gut.“'
      ],
      correct: 1,
      explanation: 'Ehrlich zugeben, dass man abgelenkt war, zeigt Respekt. Tommy merkt: Was er erzählt, ist dir wirklich wichtig. Kinder spüren schnell, wenn nur so getan wird.'
    },
    {
      id: 'kom-09', difficulty: 1,
      question: 'Tommy (6) will abends nicht ins Bett und quengelt immer weiter. Was sagst du?',
      answers: [
        '„Wenn du jetzt nicht sofort gehst, holt dich heute Nacht der schwarze Mann.“',
        '„Noch fünf Minuten, dann ist Schlafenszeit. Suchst du schon mal ein Buch aus?“',
        'Ich lasse ihn so lange aufbleiben, bis er von ganz allein müde wird.'
      ],
      correct: 1,
      penalties: { 0: 3 },
      explanation: 'Eine klare Ankündigung mit kleiner Wahlmöglichkeit macht das Zubettgehen leichter. Kindern mit erfundenen Schreckgestalten zu drohen, erzeugt echte Ängste und Albträume – das schadet mehr als es nützt.'
    },
    {
      id: 'kom-10', difficulty: 1,
      question: 'Tommy (5) erzählt mit leuchtenden Augen, dass im Garten ein Drache gelandet ist. Was sagst du?',
      answers: [
        '„Hör auf zu lügen. Drachen gibt es nicht, das weißt du ganz genau.“',
        '„Was für eine spannende Geschichte! Hast du dir die ausgedacht?“',
        'Ich höre gar nicht hin und sage ihm nur, dass er sich an den Tisch setzen soll.'
      ],
      correct: 1,
      explanation: 'Fantasiegeschichten sind in diesem Alter normal und keine Lügen. Interesse und eine sanfte Frage helfen Tommy, Fantasie und Wirklichkeit zu unterscheiden – ohne ihn zu beschämen.'
    },

    /* ---------- mittel ---------- */
    {
      id: 'kom-11', difficulty: 2,
      question: 'Du findest einen Test mit einer schlechten Note, den Tommy versteckt hat. Wie sprichst du ihn an?',
      answers: [
        '„Ich habe den Test gefunden. Ich bin nicht sauer – ich will verstehen, was los war.“',
        'Ich werde richtig laut und gebe ihm sofort zwei Wochen Hausarrest.',
        'Ich sage nichts und unterschreibe einfach, damit es keinen unnötigen Streit gibt.'
      ],
      correct: 0,
      explanation: 'Tommy hat den Test versteckt, weil er Angst hatte. Ein ruhiges Gespräch baut diese Angst ab – dann kommt er beim nächsten Mal von selbst. Wut bestätigt seine Angst, Schweigen löst nichts.'
    },
    {
      id: 'kom-12', difficulty: 2,
      question: 'Tommy (12) möchte abends länger aufbleiben und bringt gute Argumente vor. Wie reagierst du?',
      answers: [
        '„Weil ich es sage. Und darüber diskutiere ich auch nicht weiter mit dir.“',
        'Ich gebe sofort nach, damit wir uns nicht schon wieder deswegen streiten müssen.',
        'Ich höre seine Argumente an, erkläre meine Sicht, und wir suchen einen Kompromiss.'
      ],
      correct: 2,
      explanation: 'Aushandeln ist eine wichtige Fähigkeit. Tommy lernt: Gute Argumente werden gehört, und am Ende steht eine Lösung für beide. Machtwort oder sofortiges Nachgeben verhindern das.'
    },
    {
      id: 'kom-13', difficulty: 2,
      question: 'Tommys Lehrerin ruft an: Tommy habe heute den Unterricht gestört. Was tust du zuerst?',
      answers: [
        'Ich höre mir zuerst Tommys Sicht an, bevor ich mir ein Urteil bilde.',
        'Ich glaube der Lehrerin sofort und streiche ihm für heute das Fernsehen.',
        'Ich sage der Lehrerin, dass mein Sohn so etwas ganz bestimmt nicht tun würde.'
      ],
      correct: 0,
      explanation: 'Fair kommunizieren heißt: beide Seiten anhören. Tommy fühlt sich ernst genommen, und du bekommst ein vollständiges Bild. Vorschnelles Urteilen – in welche Richtung auch immer – verhindert eine Lösung.'
    },
    {
      id: 'kom-14', difficulty: 2,
      question: 'Tommy hat in den Klassenchat eine gemeine Nachricht über einen Mitschüler geschrieben. Wie reagierst du?',
      answers: [
        'Ich nehme ihm das Handy weg – und zwar bis zu den nächsten Sommerferien.',
        'Ich erkläre, dass hinter jedem Bildschirm ein Mensch sitzt, und er entschuldigt sich.',
        '„Im Internet schreibt doch jeder so, das darf man alles nicht so ernst nehmen.“'
      ],
      correct: 1,
      explanation: 'Online-Nachrichten haben echte Folgen. Tommy soll verstehen, wie seine Worte wirken, und Verantwortung übernehmen. Ein langes Handyverbot ohne Gespräch erklärt nichts, Verharmlosen macht Cybermobbing normal.'
    },
    {
      id: 'kom-15', difficulty: 2,
      question: 'Tommy (8) darf nicht fernsehen und schreit: „Ich hasse dich!“ Was antwortest du?',
      answers: [
        '„Dann hasse ich dich eben auch. Mal sehen, wie dir das gefällt, mein Freund.“',
        '„Du bist gerade richtig wütend auf mich. Der Fernseher bleibt trotzdem aus.“',
        'Ich mache den Fernseher doch an, damit er mich wieder lieb hat.'
      ],
      correct: 1,
      penalties: { 0: 3 },
      explanation: 'Du benennst seine Wut und bleibst trotzdem bei deiner Entscheidung – das gibt Sicherheit. Nachgeben belohnt den Ausbruch. „Ich hasse dich auch“ ist besonders verletzend: Ein Kind braucht die Gewissheit, dass die Liebe der Eltern nicht verschwindet.'
    },
    {
      id: 'kom-16', difficulty: 2,
      question: 'Tommy (10) wird von einem Mitschüler geärgert. Er will aber nicht, dass du mit der Lehrerin sprichst. Was tust du?',
      answers: [
        'Ich höre zu und verspreche, nichts ohne ihn zu tun – solange es nicht gefährlich wird.',
        'Ich rufe trotzdem gleich morgen früh heimlich bei der Lehrerin an, sicher ist sicher.',
        'Ich frage, was er sich von mir wünscht, und wir überlegen gemeinsam nächste Schritte.'
      ],
      correct: [0, 2],
      explanation: 'Hier waren zwei Antworten richtig: Tommy hat dir etwas anvertraut – dieses Vertrauen zu schützen und ihn einzubeziehen, ist wichtig. Ein heimlicher Anruf kann dazu führen, dass er dir nichts mehr erzählt.'
    },
    {
      id: 'kom-17', difficulty: 2,
      question: 'Tommy beschwert sich: „Immer bekommt meine Schwester alles!“ Was sagst du?',
      answers: [
        '„Das stimmt doch gar nicht. Hör auf, so übertrieben zu jammern.“',
        '„Du hast das Gefühl, es geht ungerecht zu. Wann war das zuletzt so?“',
        '„Sie ist eben jünger und braucht einfach mehr. Das musst du jetzt verstehen.“'
      ],
      correct: 1,
      explanation: 'Aktives Zuhören: Du gibst sein Gefühl wieder und fragst nach einem konkreten Beispiel. So kann man sachlich darüber reden. Widerspruch oder Erklärungen ohne Zuhören lassen ihn allein mit seinem Gefühl.'
    },
    {
      id: 'kom-18', difficulty: 2,
      question: 'Tommy hat schon wieder vergessen, den Müll rauszubringen. Was sagst du?',
      answers: [
        '„Du bist echt zu nichts zu gebrauchen. Nicht mal das kriegst du hin.“',
        'Ich bringe ihn wortlos selbst raus und bin den restlichen Abend beleidigt.',
        '„Der Müll steht noch da. Bring ihn bitte jetzt raus, bevor du weiterspielst.“'
      ],
      correct: 2,
      penalties: { 0: 3 },
      explanation: 'Eine klare, freundliche Aufforderung ist am wirksamsten. Schweigend beleidigt sein löst nichts. „Du bist zu nichts zu gebrauchen“ greift Tommy als ganze Person an – solche Sätze verletzen tief und bleiben hängen.'
    },
    {
      id: 'kom-19', difficulty: 2,
      question: 'Tommy (9) fragt dich beim Abendessen, woher eigentlich die Babys kommen. Was tust du?',
      answers: [
        '„Das erkläre ich dir, wenn du älter bist. So etwas fragt man nicht beim Essen.“',
        'Ich beantworte die Frage ehrlich und altersgerecht und frage, was er schon weiß.',
        '„Das lernst du in der Schule. Dafür sind die Lehrer ja schließlich da.“'
      ],
      correct: 1,
      explanation: 'Ehrliche, altersgerechte Antworten zeigen Tommy, dass er mit jeder Frage zu dir kommen kann. Wer abblockt, schickt ihn zu anderen Quellen – oft zu schlechteren.'
    },
    {
      id: 'kom-20', difficulty: 2,
      question: 'Tommy (12) will einen eigenen Videokanal starten. Du hast Bedenken. Wie reagierst du?',
      answers: [
        '„Kommt überhaupt nicht in Frage. Das ist viel zu gefährlich für Kinder in deinem Alter.“',
        '„Klar, mach ruhig. Du wirst schon wissen, was du da tust.“',
        'Ich frage nach seinen Plänen, nenne meine Bedenken, und wir legen sichere Regeln fest.'
      ],
      correct: 2,
      explanation: 'Offen über Wünsche und Sorgen zu reden, führt zu Regeln, die Tommy versteht und eher einhält. Ein pauschales Verbot verhindert das Gespräch, blindes Erlauben lässt ihn mit Risiken allein.'
    },

    /* ---------- schwer ---------- */
    {
      id: 'kom-21', difficulty: 3,
      question: 'Tommy (14) antwortet auf jede Frage nach der Schule nur mit „Gut.“ Was hilft am ehesten?',
      answers: [
        'Ich stelle offenere Fragen, z. B. „Worüber hast du heute gelacht?“',
        'Ich frage jeden Tag noch hartnäckiger nach, bis er endlich mehr erzählt.',
        'Ich nutze ruhige Momente nebenbei, etwa beim Autofahren, in denen er von selbst erzählt.'
      ],
      correct: [0, 2],
      explanation: 'Hier waren zwei Antworten richtig: Offene Fragen und entspannte Gelegenheiten öffnen Jugendliche eher. Hartnäckiges Nachbohren erzeugt dagegen Druck und noch kürzere Antworten.'
    },
    {
      id: 'kom-22', difficulty: 3,
      question: 'Nach einem Streit merkst du, dass Tommy eigentlich recht hatte. Was tust du?',
      answers: [
        'Ich sage nichts mehr dazu – als Erwachsener muss ich nicht jeden Fehler zugeben.',
        '„Ich habe nachgedacht: Du hattest recht. Es tut mir leid.“',
        'Ich mache ihm ein kleines Geschenk, damit er merkt, dass alles wieder gut ist.'
      ],
      correct: 1,
      explanation: 'Wer sich entschuldigt, zeigt Größe – und Tommy lernt, dass Fehler zugeben normal ist. Ein Geschenk ersetzt keine Worte, und Schweigen lehrt ihn, dass Erwachsene nie falsch liegen dürfen.'
    },
    {
      id: 'kom-23', difficulty: 3,
      question: 'Tommy (9) behauptet, er habe seine Hausaufgaben gemacht. Du siehst aber, dass sie fehlen. Was sagst du?',
      answers: [
        'Ich frage ihn noch einmal, ob er sie wirklich gemacht hat, und warte ab, ob er weiter lügt.',
        '„Die Hausaufgaben fehlen. Was ist los – war es zu schwer?“',
        '„Du bist ein Lügner. Dir kann man wirklich überhaupt nichts mehr glauben.“'
      ],
      correct: 1,
      penalties: { 2: 3 },
      explanation: 'Sag ruhig, was du weißt, und frag nach dem Grund – oft steckt Überforderung dahinter. Eine Falle zu stellen, lockt ihn nur in die nächste Lüge. Tommy als „Lügner“ abzustempeln, schadet seinem Selbstbild und macht Ehrlichkeit nicht wahrscheinlicher.'
    },
    {
      id: 'kom-24', difficulty: 3,
      question: 'Tommy (13) kommt mit grün gefärbten Haaren nach Hause – ohne vorher zu fragen. Was sagst du?',
      answers: [
        '„So gehst du mir nicht aus dem Haus. Das wird sofort wieder rausgewaschen.“',
        '„Na, das ist eine Überraschung! Ich hätte mir gewünscht, dass du vorher fragst.“',
        'Ich sage gar nichts und warte, bis er von selbst merkt, wie albern das aussieht.'
      ],
      correct: 1,
      explanation: 'Du bleibst gelassen und sagst trotzdem ehrlich, was dich stört – eine Ich-Botschaft ohne Machtkampf. Haare wachsen nach, das Vertrauen zwischen euch ist wichtiger. Stummes Abwarten wirkt abwertend.'
    },
    {
      id: 'kom-25', difficulty: 3,
      question: 'Tommy wirft dir vor: „Du hörst mir nie zu!“ Was antwortest du?',
      answers: [
        '„Das stimmt doch gar nicht. Ich höre dir ständig zu, das weißt du genau.“',
        '„Klingt, als hättest du dich nicht gehört gefühlt. Wann war das?“',
        '„Dann musst du eben deutlicher sagen, was du von mir willst.“'
      ],
      correct: 1,
      explanation: 'Statt dich zu verteidigen, nimmst du den Vorwurf als Information ernst und fragst nach. Genau das ist Zuhören. Rechtfertigungen bestätigen leider seinen Eindruck.'
    },
    {
      id: 'kom-26', difficulty: 3,
      question: 'Tommy (15) hat dir anvertraut, dass er verliebt ist. Bei der Familienfeier wird gerade über Liebe gescherzt. Was tust du?',
      answers: [
        'Ich erzähle lachend davon, weil es doch so süß ist und sich alle mit ihm freuen.',
        'Ich behalte sein Geheimnis für mich, auch wenn es mir auf der Zunge liegt.',
        'Ich mache nur eine kleine Andeutung, ohne seinen Namen ganz direkt zu nennen.'
      ],
      correct: 1,
      penalties: { 0: 4 },
      explanation: 'Ein anvertrautes Geheimnis ist ein großer Vertrauensbeweis. Selbst eine „kleine Andeutung“ kann Tommy bloßstellen. Es vor allen auszuplaudern, ist ein schwerer Vertrauensbruch – danach wird er dir so schnell nichts mehr erzählen.'
    },
    {
      id: 'kom-27', difficulty: 3,
      question: 'Tommy (12) kommt bei einer Matheaufgabe nicht weiter. Du kennst die Lösung. Wie hilfst du am besten?',
      answers: [
        'Ich sage ihm die Lösung, damit er schneller fertig ist und noch spielen kann.',
        'Ich stelle Fragen, die ihn selbst auf den Lösungsweg bringen.',
        '„Das hattet ihr doch im Unterricht. Da hättest du eben besser aufpassen müssen.“'
      ],
      correct: 1,
      explanation: 'Gute Fragen helfen Tommy, selbst zu denken – das Erfolgserlebnis gehört dann ihm. Die fertige Lösung spart Zeit, aber er lernt nichts. Vorwürfe machen ihn nur unsicher.'
    },
    {
      id: 'kom-28', difficulty: 3,
      question: 'Du und dein Partner seid euch beim Taschengeld nicht einig. Tommy steht daneben und wartet. Was sagst du?',
      answers: [
        '„Darüber müssen wir zwei erst noch reden. Du bekommst morgen eine Antwort.“',
        'Ich gebe Tommy einfach recht, damit er merkt, dass ich auf seiner Seite stehe.',
        'Wir besprechen das erst unter uns Erwachsenen und sagen ihm dann gemeinsam die Entscheidung.'
      ],
      correct: [0, 2],
      explanation: 'Hier waren zwei Antworten richtig: Eltern sollten Meinungsverschiedenheiten erst unter sich klären und dann gemeinsam auftreten. Sich vor dem Kind gegeneinander auszuspielen, verunsichert alle.'
    },
    {
      id: 'kom-29', difficulty: 3,
      question: 'Tommy entschuldigt sich bei dir für einen Streit. Du bist aber innerlich noch wütend. Was sagst du?',
      answers: [
        '„Schon gut, alles vergessen“ – obwohl ich innerlich noch richtig sauer bin.',
        '„Danke für die Entschuldigung. Ich brauche noch kurz Zeit, dann ist es gut.“',
        '„Eine Entschuldigung reicht diesmal nicht. Ich rede heute nicht mehr mit dir.“'
      ],
      correct: 1,
      explanation: 'Ehrlich sein über die eigenen Gefühle und die Entschuldigung trotzdem anerkennen – das ist reife Kommunikation. „Schon gut“ stimmt nicht und kommt später wieder hoch, Schweigen bestraft seine Entschuldigung.'
    },
    {
      id: 'kom-30', difficulty: 3,
      question: 'Tommy (16) möchte am Samstag auf eine Party. Du bist unsicher. Wie gehst du vor?',
      answers: [
        '„Nein. Partys sind einfach zu gefährlich, das kann ich nicht verantworten.“',
        '„Okay, aber ich rufe jede halbe Stunde an, um zu hören, ob alles in Ordnung ist.“',
        'Wir sprechen über meine Sorgen und vereinbaren gemeinsam Regeln und eine Abholzeit.'
      ],
      correct: 2,
      explanation: 'Gemeinsam vereinbarte Regeln geben Sicherheit und zeigen Vertrauen. Ein pauschales Nein führt oft zu Heimlichkeiten, ständige Kontrollanrufe sind für Jugendliche peinlich und werden ignoriert.'
    }
  ]
});
