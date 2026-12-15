/**
 * Fragen der Kategorie RÜCKSICHTNAHME (30 Stück: je 10 leicht, mittel, schwer)
 * Aufbau der Felder: siehe js/questions/empathie.js
 */
(function (root, data) {
  if (typeof module === 'object' && module.exports) module.exports = data;
  else (root.SOCIAL_QUESTION_SETS = root.SOCIAL_QUESTION_SETS || []).push(data);
})(typeof globalThis !== 'undefined' ? globalThis : this, {
  category: 'ruecksicht',
  questions: [
    /* ---------- leicht ---------- */
    {
      id: 'rueck-01', difficulty: 1,
      question: 'Tommy hört laut Musik, während seine kleine Schwester Mittagsschlaf macht. Was tust du?',
      answers: [
        'Ich erinnere ihn freundlich daran und schlage Kopfhörer vor.',
        'Ich nehme ihm die Lautsprecherbox einfach weg, ohne etwas dazu zu erklären.',
        'Ich lasse ihn. Es ist schließlich sein Zimmer und auch seine Musik.'
      ],
      correct: 0,
      explanation: 'Tommy hat nicht böse gehandelt, er hat nur nicht daran gedacht. Ein freundlicher Hinweis mit Lösung zeigt ihm, wie er Rücksicht nehmen und trotzdem Musik hören kann.'
    },
    {
      id: 'rueck-02', difficulty: 1,
      question: 'Im vollen Bus steht eine ältere Frau mit Gehstock. Tommy sitzt. Was tust du?',
      answers: [
        'Ich sage nichts. Wir haben schließlich auch ganz normal für unseren Platz bezahlt.',
        'Ich ermutige Tommy, ihr seinen Platz anzubieten.',
        'Ich ziehe ihn vor allen Leuten hoch und schimpfe laut mit ihm.'
      ],
      correct: 1,
      explanation: 'Wenn Tommy selbst den Platz anbietet, erlebt er, wie gut sich Hilfsbereitschaft anfühlt. Bloßstellen vor anderen beschämt ihn nur.'
    },
    {
      id: 'rueck-03', difficulty: 1,
      question: 'Tommy isst den letzten Keks, obwohl seine Geschwister auch noch einen wollten. Wie reagierst du?',
      answers: [
        '„Pech für die anderen. Wer zuerst kommt, mahlt eben zuerst.“',
        'Er bekommt ab jetzt gar keine Kekse mehr, damit er es endlich einmal lernt.',
        'Ich sage, dass man vorher fragt oder teilt, und wir überlegen, wie er es nächstes Mal macht.'
      ],
      correct: 2,
      explanation: 'Rücksicht bedeutet, an die anderen zu denken, bevor man handelt. Eine Lösung für das nächste Mal ist nachhaltiger als eine übertriebene Strafe.'
    },
    {
      id: 'rueck-04', difficulty: 1,
      question: 'Nach dem Picknick im Park lässt Tommy seine Verpackungen auf der Wiese liegen. Was tust du?',
      answers: [
        'Ich bitte ihn, den Müll mitzunehmen, damit andere den Park auch sauber genießen.',
        'Ich hebe den Müll still selbst auf und sage lieber nichts weiter dazu.',
        '„Dafür gibt es doch Leute, die den Park sauber machen.“'
      ],
      correct: 0,
      explanation: 'Rücksicht gilt auch für Menschen, die wir nicht kennen, und für die Umwelt. Wenn Tommy seinen Müll selbst wegräumt, übernimmt er Verantwortung.'
    },
    {
      id: 'rueck-05', difficulty: 1,
      question: 'Tommy unterbricht dich ständig, wenn du telefonierst. Was tust du?',
      answers: [
        'Ich lege jedes Mal sofort auf, wenn er etwas von mir will.',
        'Wir vereinbaren ein Zeichen: Hand auf meinen Arm, und ich bin gleich für ihn da.',
        'Ich schicke ihn wütend aus dem Zimmer, bis ich mit dem Telefonat fertig bin.'
      ],
      correct: 1,
      explanation: 'Mit einem vereinbarten Zeichen lernt Tommy zu warten – und weiß trotzdem, dass er gesehen wird. Sofort auflegen lehrt ihn, dass er immer Vorrang hat.'
    },
    {
      id: 'rueck-06', difficulty: 1,
      question: 'Tommy macht sich über die altmodische Kleidung eines Mitschülers lustig. Wie reagierst du?',
      answers: [
        'Ich lache mit, weil die Kleidung wirklich ein bisschen komisch klingt.',
        '„Hauptsache, dir passiert so etwas nicht. Du hast ja zum Glück schöne Sachen.“',
        'Ich erkläre, dass jeder Mensch Respekt verdient – egal, was er trägt.'
      ],
      correct: 2,
      explanation: 'Respekt vor Unterschieden ist ein Kern von Rücksichtnahme. Vielleicht kann sich die Familie keine neuen Sachen leisten. Mitlachen bestärkt Tommy darin, andere herabzusetzen.'
    },
    {
      id: 'rueck-07', difficulty: 1,
      question: 'Tommy spielt im Treppenhaus Fußball. Die Nachbarin beschwert sich über den Lärm. Was tust du?',
      answers: [
        'Er entschuldigt sich bei ihr, und wir suchen einen besseren Platz zum Spielen.',
        '„Die Nachbarin ist doch sowieso immer schlecht gelaunt, hör da gar nicht hin.“',
        'Ich verbiete ihm das Fußballspielen gleich für den ganzen Monat.'
      ],
      correct: 0,
      explanation: 'So wird die Nachbarin ernst genommen, und Tommy darf trotzdem weiterspielen – nur am richtigen Ort. Die Nachbarin schlechtzumachen lehrt Respektlosigkeit.'
    },
    {
      id: 'rueck-08', difficulty: 1,
      question: 'Tommy (13) hat sich ohne zu fragen die Kopfhörer seines Bruders genommen. Wie reagierst du?',
      answers: [
        '„Unter Geschwistern gehört doch sowieso alles allen, das ist kein Problem.“',
        '„Fremde Sachen nur mit Erlaubnis. Gib sie zurück und frag nächstes Mal.“',
        'Ich nehme ihm zur Strafe seine eigenen Kopfhörer weg.'
      ],
      correct: 1,
      explanation: 'Das Eigentum anderer zu respektieren, ist Rücksichtnahme. Zurückgeben und künftig fragen ist eine klare, faire Konsequenz. Vergeltung lehrt nur Vergeltung.'
    },
    {
      id: 'rueck-09', difficulty: 1,
      question: 'Im Restaurant rennt Tommy (5) zwischen den Tischen herum. Was tust du?',
      answers: [
        'Ich lasse ihn rennen. Kinder brauchen nun einmal viel Bewegung.',
        'Ich hole ihn an den Tisch, erkläre warum und gebe ihm etwas zum Malen.',
        'Ich drohe laut, dass wir nie wieder essen gehen, wenn er nicht sofort sitzen bleibt.'
      ],
      correct: 1,
      explanation: 'Andere Gäste und das Personal mit heißen Tellern brauchen Platz und Ruhe. Eine kurze Erklärung plus Beschäftigung hilft Tommy, sitzen zu bleiben. Leere Drohungen verlieren schnell ihre Wirkung.'
    },
    {
      id: 'rueck-10', difficulty: 1,
      question: 'Im Wartezimmer beim Arzt spielt Tommy (6) mit lautem Ton am Tablet. Was sagst du?',
      answers: [
        'Ich lasse ihn ruhig, Hauptsache, er ist beschäftigt und quengelt nicht herum.',
        'Ich nehme ihm das Tablet weg und sage, dass es heute gar keins mehr gibt.',
        '„Hier warten auch kranke Menschen. Machst du den Ton bitte leise?“'
      ],
      correct: 2,
      explanation: 'Ein kurzer Hinweis auf die anderen hilft Tommy, an sie zu denken – und er darf weiterspielen. Ein komplettes Verbot ist übertrieben, Wegsehen lässt die anderen Patienten leiden.'
    },

    /* ---------- mittel ---------- */
    {
      id: 'rueck-11', difficulty: 2,
      question: 'Tommys kleine Schwester will mitspielen, aber Tommy und seine Freunde wollen unter sich sein. Was tust du?',
      answers: [
        'Ich bestimme, dass Tommy seine Schwester ab jetzt immer und überall mitspielen lassen muss.',
        'Erst ein Spiel mit ihr, danach dürfen Tommy und seine Freunde unter sich sein.',
        'Ich sage der Schwester, dass sie ihren großen Bruder nicht ständig nerven soll.'
      ],
      correct: 1,
      explanation: 'Rücksichtnahme gilt in beide Richtungen: Tommy darf eigene Freunde haben, und die Schwester möchte dazugehören. Ein Kompromiss berücksichtigt beide.'
    },
    {
      id: 'rueck-12', difficulty: 2,
      question: 'Tommy ist erkältet und will unbedingt Opa besuchen, der gesundheitlich angeschlagen ist. Was tust du?',
      answers: [
        'Wir fahren trotzdem hin, es ist ja wirklich nur eine leichte Erkältung.',
        'Wir fahren hin, Tommy soll dort einfach möglichst wenig husten und niesen.',
        'Wir rufen Opa per Video an und besuchen ihn, wenn Tommy wieder gesund ist.'
      ],
      correct: 2,
      explanation: 'Rücksicht heißt manchmal, auf etwas zu verzichten, um andere zu schützen. Mit dem Videoanruf bleibt die Verbindung zu Opa trotzdem bestehen.'
    },
    {
      id: 'rueck-13', difficulty: 2,
      question: 'Tommy macht sich über einen Jungen lustig, der ein Hörgerät trägt. Was tust du?',
      answers: [
        'Ich erkläre, wofür ein Hörgerät gut ist und wie verletzend Spott sein kann.',
        '„Das hat er ja vermutlich gar nicht gehört, also ist es auch nicht so schlimm.“',
        'Ich sage nur kurz „Lass das“ und rede dann nicht weiter darüber.'
      ],
      correct: 0,
      explanation: 'Wissen baut Vorurteile ab: Wer versteht, wie ein Hörgerät hilft, findet es nicht mehr komisch. Ein knappes „Lass das“ ohne Erklärung lehrt Tommy nicht, warum Spott verletzt.'
    },
    {
      id: 'rueck-14', difficulty: 2,
      question: 'Tommy (13) sitzt beim Familienessen nur am Handy. Was tust du?',
      answers: [
        'Ich lasse ihn, solange er wenigstens mit am Tisch sitzt und mitisst.',
        'Wir vereinbaren: Beim Essen bleiben alle Handys weg – auch meins.',
        'Ich nehme ihm das Handy weg und lese seine Nachrichten laut am Tisch vor.'
      ],
      correct: 1,
      penalties: { 2: 4 },
      explanation: 'Eine Regel für alle wirkt fair und macht das Essen wieder zu einer gemeinsamen Zeit. Private Nachrichten vor der Familie vorzulesen, ist eine schwere Bloßstellung und verletzt Tommys Privatsphäre.'
    },
    {
      id: 'rueck-15', difficulty: 2,
      question: 'Im Kino unterhält sich Tommy laut mit seinem Freund. Was tust du?',
      answers: [
        'Ich flüstere ihm zu, dass andere den Film hören möchten.',
        'Ich sage nichts, im Kino ist es durch den Film ja sowieso schon ziemlich laut.',
        '„Wenn ihr etwas besprechen wollt, macht das bitte nach dem Film.“'
      ],
      correct: [0, 2],
      explanation: 'Hier waren zwei Antworten richtig: Ein leiser Hinweis oder ein Vorschlag für später helfen Tommy, Rücksicht auf die anderen Zuschauer zu nehmen. Nichts sagen stört alle anderen weiter.'
    },
    {
      id: 'rueck-16', difficulty: 2,
      question: 'Tommy (10) will seinen Geburtstag bis spät abends laut im Garten feiern. Was tust du?',
      answers: [
        'Wir sagen den Nachbarn vorher Bescheid und vereinbaren eine Uhrzeit für Ruhe.',
        '„Einmal im Jahr dürfen wir laut sein. Die Nachbarn müssen das eben aushalten.“',
        'Ich sage die Feier ab, weil sich die Nachbarn beschweren könnten.'
      ],
      correct: 0,
      explanation: 'Ankündigen und eine Ruhezeit vereinbaren – so kann Tommy feiern, und die Nachbarn fühlen sich respektiert. Die Feier ganz abzusagen, ist unnötig.'
    },
    {
      id: 'rueck-17', difficulty: 2,
      question: 'Beim Bäcker stellt sich Tommy einfach vor alle Wartenden. Was tust du?',
      answers: [
        '„Gut gemacht, wer schnell ist, kommt eben eher dran.“',
        'Ich hole ihn zurück ans Ende der Schlange und erkläre, warum man wartet.',
        'Ich schäme mich und tue einfach so, als würde ich ihn gar nicht kennen.'
      ],
      correct: 1,
      explanation: 'Anstellen ist eine einfache Form von Rücksicht: Alle haben die gleiche Zeit. Du korrigierst das Verhalten ruhig und erklärst es. Wegschauen lässt Tommy allein mit dem Ärger der anderen.'
    },
    {
      id: 'rueck-18', difficulty: 2,
      question: 'Tommys Freund isst aus religiösen Gründen kein Schweinefleisch. Ihr grillt Würstchen. Was tust du?',
      answers: [
        'Ich frage vorher nach und biete ihm etwas an, das er essen kann.',
        '„Er soll sich halt die Brötchen und den Salat nehmen, dann wird er auch satt.“',
        'Ich sage nichts und hoffe, dass er es heute nicht ganz so genau nimmt.'
      ],
      correct: 0,
      explanation: 'Gastfreundschaft heißt, an die Bedürfnisse aller Gäste zu denken. Nachfragen zeigt Respekt. Den Freund mit Beilagen abzuspeisen oder zu hoffen, dass er seine Regeln bricht, ist rücksichtslos.'
    },
    {
      id: 'rueck-19', difficulty: 2,
      question: 'Tommy zieht im Winter die nassen Schuhe im Flur aus und lässt alles mitten im Weg liegen. Was tust du?',
      answers: [
        'Ich räume es wie immer selbst weg, er hat ja schließlich genug für die Schule zu tun.',
        'Ich erinnere ihn, dass alle durch den Flur müssen, und er räumt auf.',
        'Ich stelle seine Schuhe zur Strafe vor die Haustür in den Schnee.'
      ],
      correct: 1,
      explanation: 'Gemeinsame Räume brauchen Rücksicht. Ein kurzer Hinweis und selbst aufräumen lassen – so lernt Tommy Verantwortung. Hinterherräumen nimmt sie ihm ab, die Strafe hat mit dem Problem nichts zu tun.'
    },
    {
      id: 'rueck-20', difficulty: 2,
      question: 'Tommy (12) zockt nachts lange. Sein Bruder im selben Zimmer kann nicht schlafen. Was tust du?',
      answers: [
        '„Dein Bruder soll sich eben die Decke über den Kopf ziehen, dann geht das schon.“',
        'Wir vereinbaren eine Uhrzeit, ab der im Zimmer Ruhe ist.',
        'Ich nehme Tommy die Konsole für immer weg.'
      ],
      correct: 1,
      explanation: 'Eine feste Ruhezeit schützt den Schlaf des Bruders, und Tommy weiß, woran er ist. „Für immer“-Strafen sind nicht durchzuhalten und lehren keine Rücksicht.'
    },

    /* ---------- schwer ---------- */
    {
      id: 'rueck-21', difficulty: 3,
      question: 'Tommy (14) will auf der Klassenfahrt im Bus neben seinem Freund sitzen. Ein neuer Schüler fragt, ob er sich dazusetzen darf. Was rätst du Tommy?',
      answers: [
        '„Du darfst dich setzen, wohin du willst. Es ist schließlich deine Klassenfahrt.“',
        '„Vielleicht findet ihr zu dritt einen Platz – oder ihr wechselt euch ab.“',
        '„Setz dich auf jeden Fall neben den Neuen, das gehört sich einfach so.“'
      ],
      correct: 1,
      explanation: 'Rücksicht auf den Neuen und Tommys Wunsch, bei seinem Freund zu sitzen, lassen sich verbinden. Eine starre Regel – in die eine oder andere Richtung – übergeht jeweils jemanden.'
    },
    {
      id: 'rueck-22', difficulty: 3,
      question: 'Tommy (13) hat ein peinliches Foto von seinem Freund gepostet – ohne zu fragen. Was sagst du?',
      answers: [
        '„Frag ihn, ob das okay ist – und lösch es sofort, wenn er es nicht will.“',
        '„Ist doch nur ein lustiges Foto, darüber kann man doch lachen.“',
        'Ich erkläre ihm, dass jeder selbst darüber entscheiden darf, welche Fotos von ihm online stehen.'
      ],
      correct: [0, 2],
      explanation: 'Hier waren zwei Antworten richtig: Das Recht am eigenen Bild gilt für alle. Nachfragen und im Zweifel löschen zeigt Rücksicht. „Ist doch lustig“ übersieht, dass es für den Freund vielleicht gar nicht lustig ist.'
    },
    {
      id: 'rueck-23', difficulty: 3,
      question: 'Tommy (11) hat einen schlechten Tag und lässt seine Laune an der ganzen Familie aus. Was sagst du?',
      answers: [
        '„Mit deiner Laune bist du echt eine Zumutung. Kein Wunder, dass dich keiner mag.“',
        '„Du hast offenbar einen schlechten Tag. Trotzdem gehen wir freundlich miteinander um.“',
        'Ich gehe ihm aus dem Weg, bis seine Laune von allein besser wird.'
      ],
      correct: 1,
      penalties: { 0: 3 },
      explanation: 'Du zeigst Verständnis und setzt trotzdem eine klare Grenze. Aus dem Weg gehen lässt die Familie allein. „Kein Wunder, dass dich keiner mag“ ist ein tief verletzender Satz, den Kinder lange mit sich tragen.'
    },
    {
      id: 'rueck-24', difficulty: 3,
      question: 'Tommy (15) möchte, dass du anklopfst, bevor du sein Zimmer betrittst. Wie reagierst du?',
      answers: [
        '„Das ist fair. Ich klopfe ab jetzt an.“',
        '„Das ist immer noch mein Haus. Ich gehe hinein, wann immer ich will.“',
        'Ich durchsuche heimlich sein Zimmer, um zu sehen, was er da wohl vor mir verbirgt.'
      ],
      correct: 0,
      penalties: { 2: 3 },
      explanation: 'Jugendliche brauchen Privatsphäre – Anklopfen ist eine einfache Form von Respekt. Ein heimliches Durchsuchen ohne konkreten Anlass ist ein Vertrauensbruch, der die Beziehung schwer beschädigen kann.'
    },
    {
      id: 'rueck-25', difficulty: 3,
      question: 'Oma hat Tommy einen Pulli gestrickt, der ihm überhaupt nicht gefällt. Sie fragt, ob er ihn mag. Was rätst du Tommy vorher?',
      answers: [
        '„Sag ruhig ganz offen, dass er dir nicht gefällt. Ehrlich währt am längsten.“',
        '„Sag einfach, dass du ihn toll findest und ihn jeden Tag anziehen wirst.“',
        '„Bedank dich für die viele Arbeit und sag, was dir an dem Pulli gefällt.“'
      ],
      correct: 2,
      explanation: 'Ehrlichkeit und Rücksicht schließen sich nicht aus: Tommy kann echte Dankbarkeit für die Mühe zeigen, ohne zu lügen oder Oma zu kränken. Schonungslose Ehrlichkeit verletzt, Übertreibungen fallen später auf.'
    },
    {
      id: 'rueck-26', difficulty: 3,
      question: 'Tommy (10) will einen Freund im Rollstuhl nicht zum Kletterpark-Geburtstag einladen, weil er dort nicht mitmachen kann. Was sagst du?',
      answers: [
        '„Stimmt schon, das wäre für ihn eh nur langweilig. Lad ihn lieber einfach nicht ein.“',
        '„Frag ihn doch, oder sucht ein Ziel, bei dem alle mitmachen können.“',
        '„Lad ihn ein, aber sag ihm vorher, dass er dann eben nur zuschauen muss.“'
      ],
      correct: 1,
      explanation: 'Rücksicht heißt, niemanden auszuschließen – und den Freund selbst entscheiden zu lassen. Über seinen Kopf hinweg zu bestimmen, was für ihn langweilig ist, ist gut gemeint, aber ausgrenzend.'
    },
    {
      id: 'rueck-27', difficulty: 3,
      question: 'Tommy (12) hat zwei Freunde zu Besuch und will mit ihnen ins Kino. Einer kann es sich nicht leisten. Was tust du?',
      answers: [
        'Wir schlagen etwas vor, das nichts kostet, z. B. einen Filmabend bei uns.',
        '„Schade für ihn. Ihr zwei könnt ja trotzdem ins Kino gehen.“',
        'Ich spreche das Geld nicht vor allen an und finde unauffällig eine Lösung für alle.'
      ],
      correct: [0, 2],
      explanation: 'Hier waren zwei Antworten richtig: Eine kostenlose Alternative oder eine diskrete Lösung schützen die Würde des Freundes. Ihn zurückzulassen, zeigt ihm deutlich, dass er nicht dazugehört.'
    },
    {
      id: 'rueck-28', difficulty: 3,
      question: 'Tommy (14) führt im vollen Bus laute Videoanrufe. Was sagst du?',
      answers: [
        '„Im Bus darf jeder telefonieren, das ist doch völlig normal heutzutage.“',
        '„Andere wollen im Bus ihre Ruhe. Schreib lieber oder sprich leise.“',
        'Ich nehme ihm sofort vor allen Fahrgästen das Handy aus der Hand.'
      ],
      correct: 1,
      explanation: 'Erlaubt ist nicht automatisch rücksichtsvoll. Ein klarer Hinweis mit Alternative hilft Tommy, an die anderen zu denken. Ihm das Handy vor allen abzunehmen, beschämt ihn.'
    },
    {
      id: 'rueck-29', difficulty: 3,
      question: 'Die Lehrerin erzählt, dass Tommy seinem Sitznachbarn das Pausenbrot weggegessen hat. Was tust du?',
      answers: [
        'Er entschuldigt sich und bringt morgen ein Brot für den Sitznachbarn mit.',
        '„Der Sitznachbar hätte eben besser auf seine Sachen aufpassen müssen.“',
        'Tommy bekommt zur Strafe zwei Tage lang selbst gar kein Pausenbrot mit.'
      ],
      correct: 0,
      penalties: { 2: 3 },
      explanation: 'Entschuldigen und wiedergutmachen – so lernt Tommy, Verantwortung zu übernehmen. Die Schuld beim anderen zu suchen, ist unfair. Einem Kind als Strafe Essen zu verweigern, ist schädlich: Essen darf nie ein Druckmittel sein.'
    },
    {
      id: 'rueck-30', difficulty: 3,
      question: 'Eure Nachbarin ist alt und lebt allein. Tommy findet sie „komisch“. Was sagst du?',
      answers: [
        '„Wir müssen ja nicht mit jedem befreundet sein. Lass sie einfach in Ruhe.“',
        '„Sie ist viel allein. Wollen wir ihr mal einen Kuchen vorbeibringen?“',
        '„Ja, sie ist schon etwas seltsam. Halte da lieber ein bisschen Abstand.“'
      ],
      correct: 1,
      explanation: 'Wer andere kennenlernt, baut Vorurteile ab – und eine kleine Geste kann einem einsamen Menschen viel bedeuten. Abstand halten verstärkt nur das Gefühl, sie sei „komisch“.'
    }
  ]
});
