/**
 * Fragen der Kategorie EMPATHIE (30 Stück: je 10 leicht, mittel, schwer)
 *
 * Felder:
 *   id          eindeutige Kennung
 *   difficulty  1 = leicht, 2 = mittel, 3 = schwer
 *   question    Situation aus Sicht eines Erziehungsberechtigten
 *   answers     genau drei Antworten
 *   correct     Index der richtigen Antwort (0–2) ODER Liste mit zwei Indizes, z. B. [0, 2]
 *   penalties   optional: besonders schlimme Antwort → Abzug, z. B. { 2: 4 } = Antwort 2 kostet −4
 *   explanation Erklärung nach der Antwort
 */
(function (root, data) {
  if (typeof module === 'object' && module.exports) module.exports = data;
  else (root.SOCIAL_QUESTION_SETS = root.SOCIAL_QUESTION_SETS || []).push(data);
})(typeof globalThis !== 'undefined' ? globalThis : this, {
  category: 'empathie',
  questions: [
    /* ---------- leicht ---------- */
    {
      id: 'emp-01', difficulty: 1,
      question: 'Tommy (6) weint, weil sein hoher Turm aus Bauklötzen umgefallen ist. Wie reagierst du?',
      answers: [
        'Ich setze mich zu ihm: „Du bist richtig enttäuscht, oder? Du hast dir so viel Mühe gegeben.“',
        '„Das ist doch kein Grund zu weinen. Bau ihn einfach noch einmal neu auf.“',
        'Ich baue den Turm schnell selbst wieder auf, damit er gar nicht erst traurig bleibt.'
      ],
      correct: 0,
      explanation: 'Wenn du Tommys Gefühl in Worte fasst, lernt er, seine Gefühle zu verstehen, und fühlt sich ernst genommen. Abwerten zeigt ihm, dass Gefühle falsch sind. Alles sofort für ihn zu reparieren, nimmt ihm die Chance, es selbst zu schaffen.'
    },
    {
      id: 'emp-02', difficulty: 1,
      question: 'Tommy erzählt lachend, dass ein Mitschüler beim Sport hingefallen ist und alle gelacht haben. Wie reagierst du?',
      answers: [
        'Ich lache mit – solche Missgeschicke sehen ja wirklich oft lustig aus.',
        'Ich frage ihn ernst: „Wie hättest du dich gefühlt, wenn alle über dich gelacht hätten?“',
        'Ich verbiete ihm sofort eine Woche lang das Tablet, ohne weiter darüber zu reden.'
      ],
      correct: 1,
      explanation: 'Die Frage nach seinem eigenen Gefühl lädt Tommy zum Perspektivwechsel ein – das ist der Kern von Empathie. Mitlachen bestätigt das Verhalten, eine Strafe ohne Gespräch erklärt ihm nicht, warum es verletzend war.'
    },
    {
      id: 'emp-03', difficulty: 1,
      question: 'Tommys Hamster ist gestorben. Tommy ist sehr traurig und weint. Was machst du?',
      answers: [
        'Ich kaufe gleich morgen einen neuen Hamster, damit er schnell wieder fröhlich ist.',
        'Ich nehme seine Trauer ernst, und wir verabschieden uns gemeinsam und in Ruhe vom Hamster.',
        '„Jetzt hör schon auf zu heulen, das war doch nur ein blöder Hamster!“'
      ],
      correct: 1,
      penalties: { 2: 3 },
      explanation: 'Trauer braucht Raum. Ein gemeinsamer Abschied hilft Tommy, mit Verlust umzugehen. Ein schneller Ersatz überspielt das Gefühl. Seine Trauer zu verspotten ist besonders verletzend: Tommy lernt, dass er mit Kummer nicht zu dir kommen kann.'
    },
    {
      id: 'emp-04', difficulty: 1,
      question: 'Tommy hat seinem kleinen Bruder das Lieblingsauto weggenommen. Der Kleine weint. Wie reagierst du?',
      answers: [
        'Ich nehme Tommy das Auto wortlos weg und gebe es dem Kleinen sofort wieder zurück.',
        'Ich halte mich raus – Geschwister müssen so etwas unter sich klären.',
        '„Schau mal deinen Bruder an. Was glaubst du, wie es ihm gerade geht?“'
      ],
      correct: 2,
      explanation: 'Der Blick auf den weinenden Bruder weckt Mitgefühl und zeigt Tommy die Folgen seines Handelns. Wortloses Eingreifen erklärt nichts, und Raushalten lässt den Kleinen allein.'
    },
    {
      id: 'emp-05', difficulty: 1,
      question: 'Tommy erzählt, dass ein neues Kind in seiner Klasse kaum Deutsch spricht und in der Pause allein sitzt. Wie reagierst du?',
      answers: [
        'Ich frage, wie sich das Kind wohl fühlt, und ermutige ihn, es zum Spielen einzuladen.',
        '„Darum muss sich doch die Lehrerin kümmern. Das ist wirklich nicht deine Aufgabe, Tommy.“',
        '„Halte dich lieber fern, ihr könnt euch ja sowieso kaum unterhalten.“'
      ],
      correct: 0,
      explanation: 'Du hilfst Tommy, sich in das neue Kind hineinzuversetzen, und zeigst ihm, dass er etwas bewirken kann. Spielen klappt auch ohne viele Worte.'
    },
    {
      id: 'emp-06', difficulty: 1,
      question: 'Im Supermarkt zeigt Tommy mit dem Finger auf einen Mann im Rollstuhl und starrt ihn an. Was tust du?',
      answers: [
        'Ich ziehe ihn schnell weg und zische leise: „Das macht man nicht!“',
        'Ich erkläre ruhig, dass Anstarren unangenehm ist, und beantworte später seine Fragen.',
        'Ich tue einfach so, als hätte ich nichts bemerkt, und gehe ganz normal weiter einkaufen.'
      ],
      correct: 1,
      explanation: 'Kinder sind neugierig – das ist normal. Ruhige Erklärungen und offene Antworten lehren Respekt statt Scham. Hektisches Wegziehen vermittelt, dass Behinderung etwas „Schlimmes“ sei.'
    },
    {
      id: 'emp-07', difficulty: 1,
      question: 'Tommy (5) hat beim Kinderarzt große Angst vor der Impfung und fängt an zu weinen. Was sagst du?',
      answers: [
        '„Stell dich nicht so an! Große Jungs weinen nicht, du Baby.“',
        '„Du hast Angst, das verstehe ich. Ich halte deine Hand, gleich ist es vorbei.“',
        '„Das tut überhaupt nicht weh, versprochen. Du wirst ganz bestimmt gar nichts davon spüren.“'
      ],
      correct: 1,
      penalties: { 0: 3 },
      explanation: 'Angst ernst nehmen und Halt geben hilft am meisten. Ein falsches Versprechen („tut nicht weh“) zerstört Vertrauen, wenn es dann doch pikst. Tommy als „Baby“ zu verspotten beschämt ihn und lehrt ihn, Gefühle zu verstecken.'
    },
    {
      id: 'emp-08', difficulty: 1,
      question: 'Tommy kommt stolz mit einem selbstgemalten Bild zu dir. Du erkennst nicht, was es darstellen soll. Was sagst du?',
      answers: [
        '„Erzähl mal, was du gemalt hast! Die Farben gefallen mir.“',
        '„Toll!“ – und ich lege es zu den anderen Bildern in die Schublade.',
        '„Was soll das denn sein? Das sieht ja aus wie wildes Gekritzel.“'
      ],
      correct: 0,
      explanation: 'Echtes Interesse zeigt Tommy, dass er und seine Ideen dir wichtig sind. Ein schnelles „Toll!“ ohne Hinschauen merkt er, und Kritik nimmt ihm die Freude am Malen.'
    },
    {
      id: 'emp-09', difficulty: 1,
      question: 'Tommy (5) kann abends nicht einschlafen, weil er Angst vor Monstern unter dem Bett hat. Was tust du?',
      answers: [
        '„Monster gibt es nicht. Jetzt schlaf endlich, du bist doch schon groß.“',
        'Ich nehme seine Angst ernst, lasse ein kleines Nachtlicht an und bleibe kurz bei ihm.',
        'Ich lasse ihn ab heute einfach jede Nacht in meinem Bett schlafen, damit er keine Angst mehr hat.'
      ],
      correct: 1,
      explanation: 'Für Tommy ist die Angst echt, auch wenn die Monster es nicht sind. Ein Nachtlicht und deine Nähe geben Sicherheit. Abwinken hilft nicht, und dauerhaft im Elternbett zu schlafen, nimmt ihm die Chance, die Angst selbst zu überwinden.'
    },
    {
      id: 'emp-10', difficulty: 1,
      question: 'Tommy hat seine neue Jacke verloren und erzählt es dir ganz ängstlich. Wie reagierst du?',
      answers: [
        '„Schon wieder? Dann frierst du eben, bis du besser auf deine Sachen aufpasst.“',
        '„Egal, wir kaufen einfach eine neue. Mach dir gar keine Gedanken darüber.“',
        '„Danke, dass du es sagst. Ärgerlich – wo könnte sie denn sein?“'
      ],
      correct: 2,
      explanation: 'Tommy war ehrlich, obwohl er Angst hatte – das verdient Anerkennung. Gemeinsam suchen zeigt, dass Fehler lösbar sind. Drohen macht ihn beim nächsten Mal unehrlich, Gleichgültigkeit lehrt keine Verantwortung.'
    },

    /* ---------- mittel ---------- */
    {
      id: 'emp-11', difficulty: 2,
      question: 'Tommys Oma liegt krank im Bett. Tommy will sie nicht besuchen, weil es dort „so langweilig“ ist. Was tust du?',
      answers: [
        '„Dann bleibst du eben zu Hause. Ich will keinen Streit deswegen.“',
        '„Du kommst mit, und zwar ohne jede Diskussion. Familie geht nun einmal vor, und Oma wartet. Basta!“',
        'Ich erkläre, wie sehr Oma sich freut, und wir überlegen, was er ihr vorlesen könnte.'
      ],
      correct: 2,
      explanation: 'Wenn Tommy versteht, was der Besuch für Oma bedeutet, und selbst etwas beitragen darf, wird aus der Pflicht eine Herzensangelegenheit – ganz ohne Zwang.'
    },
    {
      id: 'emp-12', difficulty: 2,
      question: 'Tommy plant seinen Geburtstag und will ein Kind aus der Klasse nicht einladen, weil es „komisch“ sei. Was tust du?',
      answers: [
        'Ich lade das Kind einfach selbst ein, ohne Tommy etwas davon zu sagen.',
        '„Es ist dein Geburtstag. Lade ein, wen du möchtest – das geht nur dich an.“',
        'Ich frage, was er mit „komisch“ meint, und wie es sich anfühlt, als Einziger nicht eingeladen zu sein.'
      ],
      correct: 2,
      explanation: 'Du nimmst Tommys Sicht ernst und regst gleichzeitig zum Perspektivwechsel an. Die Entscheidung bleibt bei ihm, aber er trifft sie bewusster. Heimliches Einladen untergräbt sein Vertrauen.'
    },
    {
      id: 'emp-13', difficulty: 2,
      question: 'Tommys Freund ist traurig, weil sich seine Eltern trennen. Tommy weiß nicht, was er tun soll. Was rätst du ihm?',
      answers: [
        '„Hör ihm einfach zu und sei für ihn da. Das hilft oft am meisten.“',
        '„Sprich das lieber nicht an, sonst wird es für euch beide nur unangenehm.“',
        '„Sag ihm, dass das in vielen Familien passiert und er sich nicht so anstellen soll.“'
      ],
      correct: 0,
      explanation: 'Echte Empathie heißt: da sein und zuhören. Tommy muss das Problem nicht lösen. Schweigen kann sich wie Desinteresse anfühlen, und „stell dich nicht so an“ macht das Gefühl des Freundes klein.'
    },
    {
      id: 'emp-14', difficulty: 2,
      question: 'Tommy (14) kommt schlecht gelaunt aus der Schule und knallt seine Zimmertür zu. Wie reagierst du?',
      answers: [
        'Ich gehe sofort hinterher und verlange eine Erklärung für dieses unmögliche Verhalten.',
        'Ich lasse ihm Ruhe und sage später: „Wenn du reden willst, bin ich da.“',
        '„Mit der Laune brauchst du heute gar nicht erst zum Abendessen kommen.“'
      ],
      correct: 1,
      explanation: 'Jugendliche brauchen oft erst Abstand, bevor sie reden können. Ein offenes Angebot zeigt Verständnis ohne Druck. Konfrontation oder Strafe verschließen ihn eher.'
    },
    {
      id: 'emp-15', difficulty: 2,
      question: 'Tommy hat beim Wettrennen gegen seinen besten Freund gewonnen und jubelt laut direkt vor ihm. Der Freund schaut traurig. Was tust du?',
      answers: [
        'Ich freue mich mit ihm – wer gewinnt, darf das ruhig auch zeigen.',
        'Ich freue mich mit Tommy und frage ihn später, wie es seinem Freund wohl ging.',
        'Ich sage ihm vor allen anderen, dass Angeben unhöflich ist und er sich schämen sollte.'
      ],
      correct: 1,
      explanation: 'Tommy darf sich freuen – und gleichzeitig lernen, an den Verlierer zu denken. Das Gespräch später unter vier Augen schützt beide. Bloßstellen vor anderen beschämt ihn nur.'
    },
    {
      id: 'emp-16', difficulty: 2,
      question: 'Tommys bester Freund zieht in eine andere Stadt. Tommy weint beim Abschied. Was tust du?',
      answers: [
        '„Du wirst ihn sehr vermissen, oder?“ – und ich nehme ihn in den Arm.',
        '„Kopf hoch, in der Klasse findest du bestimmt ganz schnell neue Freunde.“',
        'Wir überlegen zusammen, wie die beiden in Kontakt bleiben können, z. B. per Videoanruf.'
      ],
      correct: [0, 2],
      explanation: 'Hier waren zwei Antworten richtig: Trost und Mitgefühl helfen im Moment, und eine Idee für den Kontakt gibt Hoffnung. „Kopf hoch“ ist gut gemeint, übergeht aber Tommys Trauer.'
    },
    {
      id: 'emp-17', difficulty: 2,
      question: 'Tommy (8) erzählt beschämt, dass er heute mitgelacht hat, als ein Mädchen wegen ihres Stotterns ausgelacht wurde. Was sagst du?',
      answers: [
        '„Gut, dass du darüber nachdenkst. Was könntest du morgen tun, damit es ihr besser geht?“',
        '„Das ist doch nicht so schlimm, Tommy. Die anderen haben schließlich auch alle mitgelacht.“',
        '„Na toll. Dann bist du eben auch eines von diesen fiesen Kindern.“'
      ],
      correct: 0,
      penalties: { 2: 3 },
      explanation: 'Tommy zeigt Reue – eine wichtige Chance! Du stärkst sein Gewissen und hilfst ihm, es wiedergutzumachen. Verharmlosen lehrt nichts. Ihn als „fies“ abzustempeln, ist besonders schädlich: Kinder glauben solche Urteile über sich und handeln dann danach.'
    },
    {
      id: 'emp-18', difficulty: 2,
      question: 'Tommys kleine Schwester hatte einen Albtraum. Tommy (10) macht sich lustig: „Baby, Baby!“ Was sagst du?',
      answers: [
        '„Lass sie in Ruhe, sie ist halt noch klein und versteht das alles noch nicht.“',
        '„Weißt du noch, wie gruselig deine Albträume früher waren? Was hat dir damals geholfen?“',
        'Ich schicke Tommy sofort ins Bett und sage ihm, dass es morgen zur Strafe keinen Nachtisch gibt.'
      ],
      correct: 1,
      explanation: 'Die Erinnerung an die eigenen Ängste baut eine Brücke zur Schwester – und macht Tommy vielleicht sogar zum Tröster. Eine Strafe ohne Erklärung lehrt kein Mitgefühl.'
    },
    {
      id: 'emp-19', difficulty: 2,
      question: 'In der Schule wird für Kinder in einem Erdbebengebiet gesammelt. Tommy findet, das gehe ihn nichts an. Was tust du?',
      answers: [
        'Ich nehme fünf Euro aus seiner Spardose und gebe sie für ihn in der Schule ab.',
        '„Stimmt schon, wir können nicht jedem auf der Welt helfen. Das ist in Ordnung.“',
        'Wir schauen uns gemeinsam an, wie es den Kindern dort geht, und er entscheidet dann selbst.'
      ],
      correct: 2,
      explanation: 'Mitgefühl wächst, wenn man versteht, wie es anderen geht. Die Entscheidung bleibt freiwillig. Über sein Geld zu bestimmen, nimmt ihm genau diese Erfahrung.'
    },
    {
      id: 'emp-20', difficulty: 2,
      question: 'Opa hat Demenz und erzählt dieselbe Geschichte zum dritten Mal. Tommy stöhnt laut: „Das hast du schon erzählt!“ Was tust du?',
      answers: [
        '„Recht hast du, das ist echt anstrengend mit Opa. Hör einfach nicht hin.“',
        'Ich erkläre Tommy später in Ruhe, dass Opa krank ist und sich vieles nicht mehr merken kann.',
        'Ich schimpfe direkt vor Opa mit Tommy, damit Opa merkt, dass ich ganz klar auf seiner Seite stehe.'
      ],
      correct: 1,
      explanation: 'Wenn Tommy die Krankheit versteht, kann er Geduld entwickeln. Das Gespräch unter vier Augen schützt Opas Würde. Ein Streit vor Opa macht die Situation für alle unangenehmer.'
    },

    /* ---------- schwer ---------- */
    {
      id: 'emp-21', difficulty: 3,
      question: 'Tommy (12) erzählt aufgebracht, dass sein bester Freund ihn heute vor anderen bloßgestellt hat. Dir fällt sofort ein, was er tun sollte. Wie gehst du vor?',
      answers: [
        'Ich erkläre ihm gleich ausführlich meinen Plan, wie er das morgen mit dem Freund klären kann.',
        'Ich höre erst zu, frage nach seinen Gefühlen und biete meine Idee nur an, wenn er möchte.',
        'Ich sage ihm, dass ich mit so einem Freund an seiner Stelle nichts mehr zu tun hätte.'
      ],
      correct: 1,
      explanation: 'Ratschläge kommen oft zu früh. Wer sich erst einmal verstanden fühlt, kann danach besser über Lösungen nachdenken. Ein fertiger Plan – so gut er ist – kann sich anfühlen, als würdest du nicht richtig zuhören.'
    },
    {
      id: 'emp-22', difficulty: 3,
      question: 'Tommy ist nicht in die Fußball-Auswahl gekommen, obwohl er viel trainiert hat. Was sagst du?',
      answers: [
        '„Die Trainer haben keine Ahnung. Du warst eindeutig besser als die anderen.“',
        '„Sieh es mal positiv: Jetzt hast du endlich mehr Zeit für die Schule.“',
        '„Das tut weh, nach so viel Training. Magst du erzählen, wie es war?“'
      ],
      correct: 2,
      explanation: 'Trösten heißt zuerst: das Gefühl anerkennen. Die Trainer schlechtzumachen, klingt tröstlich, lehrt aber, die Schuld bei anderen zu suchen. „Sieh es positiv“ übergeht seine Enttäuschung.'
    },
    {
      id: 'emp-23', difficulty: 3,
      question: 'Tommy (13) sagt beim Abendessen beiläufig: „Eigentlich bin ich eh allen egal.“ Wie reagierst du?',
      answers: [
        'Ich nehme den Satz ernst und frage später unter vier Augen ruhig nach, wie er das meint.',
        '„Ach Quatsch, das stimmt doch gar nicht. Wir haben dich doch alle lieb.“',
        '„Das klingt, als ginge es dir gerade nicht gut. Erzählst du mir mehr davon?“'
      ],
      correct: [0, 2],
      explanation: 'Hier waren zwei Antworten richtig: Solche Sätze verdienen Aufmerksamkeit – direkt oder später in Ruhe. „Ach Quatsch“ ist liebevoll gemeint, wischt sein Gefühl aber weg, und er erzählt vermutlich nichts mehr.'
    },
    {
      id: 'emp-24', difficulty: 3,
      question: 'Tommy ruft am zweiten Abend der Klassenfahrt weinend an: Er hat Heimweh und will abgeholt werden. Was sagst du?',
      answers: [
        'Ich fahre sofort los und hole ihn ab, damit er nicht länger traurig und allein sein muss.',
        '„Heimweh ist ganz normal. Was war heute trotzdem schön? Morgen wird es oft leichter.“',
        '„Jetzt reiß dich mal zusammen, die anderen Kinder schaffen das doch auch.“'
      ],
      correct: 1,
      explanation: 'Du nimmst das Gefühl ernst und traust Tommy gleichzeitig zu, es zu schaffen. Sofortiges Abholen nimmt ihm die Erfahrung, Heimweh zu überwinden. Vergleiche mit anderen beschämen ihn.'
    },
    {
      id: 'emp-25', difficulty: 3,
      question: 'Tommy hat seiner Freundin beim Toben versehentlich wehgetan. Er sagt nur: „War doch keine Absicht!“ Was sagst du?',
      answers: [
        '„Stimmt, wenn es wirklich keine Absicht war, musst du dich auch nicht extra entschuldigen.“',
        '„Glaub ich dir. Trotzdem tut es ihr weh – frag sie, wie es ihr geht.“',
        '„Absicht oder nicht – du gehst jetzt sofort in dein Zimmer und denkst nach.“'
      ],
      correct: 1,
      explanation: 'Auch ohne Absicht hat ein anderer Schmerzen – Mitgefühl richtet sich nach dem Gefühl des anderen, nicht nach der Schuld. Strafe passt nicht zu einem Versehen.'
    },
    {
      id: 'emp-26', difficulty: 3,
      question: 'Tommy (9) hat nachts ins Bett gemacht und schämt sich sehr. Seine Schwester hat es mitbekommen. Was tust du?',
      answers: [
        'Ich erzähle es beim Familienessen, damit es ihm peinlich ist und er besser aufpasst.',
        '„Mit neun Jahren sollte das aber wirklich nicht mehr passieren, Tommy.“',
        'Ich helfe ihm ruhig, sage, dass das passieren kann, und bitte die Schwester um Verständnis.'
      ],
      correct: 2,
      penalties: { 0: 4 },
      explanation: 'Einnässen hat meist Ursachen, die ein Kind nicht steuern kann. Ruhe und Diskretion schützen Tommy. Ihn absichtlich vor der Familie bloßzustellen, ist eine schwere Demütigung: Scham verschlimmert das Problem oft sogar.'
    },
    {
      id: 'emp-27', difficulty: 3,
      question: 'Tommy kommt strahlend mit einer 3 in Mathe nach Hause – sonst hatte er meist eine 5. Was sagst du?',
      answers: [
        '„Schön, aber mit etwas mehr Übung wäre sicher auch eine 2 drin gewesen, oder?“',
        '„Du hast dich richtig verbessert! Wie hast du das eigentlich geschafft?“',
        '„Super, dafür bekommst du heute zwanzig Euro extra von mir.“'
      ],
      correct: 1,
      explanation: 'Tommys Freude über seinen Fortschritt verdient echte Anerkennung. Die Frage nach seinem Weg stärkt sein Selbstvertrauen. Ein „aber“ dämpft die Freude, und Geld verschiebt die Motivation weg vom Lernen.'
    },
    {
      id: 'emp-28', difficulty: 3,
      question: 'Der Hund von Tommys Freund ist gestorben. Tommy sagt: „Ich weiß nicht, was ich sagen soll, deshalb gehe ich ihm aus dem Weg.“',
      answers: [
        '„Du musst nichts Perfektes sagen. ‚Das tut mir leid‘ und da sein reicht völlig.“',
        '„Das ist verständlich. Warte lieber ein paar Wochen, bis er einigermaßen darüber hinweg ist.“',
        '„Lenk ihn einfach mit etwas Lustigem ab, dann denkt er nicht so viel daran.“'
      ],
      correct: 0,
      explanation: 'Viele Menschen meiden Trauernde aus Unsicherheit – das fühlt sich für den anderen wie Ablehnung an. Ein einfacher Satz und Nähe genügen. Ablenkung kann später helfen, ersetzt aber kein Mitgefühl.'
    },
    {
      id: 'emp-29', difficulty: 3,
      question: 'Tommy (11) möchte unbedingt ein pinkes T-Shirt tragen und fragt dich, ob das okay ist. Was sagst du?',
      answers: [
        '„Natürlich, aber zieh es lieber nur zu Hause an, damit dich keiner ärgert.“',
        '„Klar, warum nicht! Und falls jemand etwas Dummes sagt, können wir gern darüber reden.“',
        '„Pink ist eher was für Mädchen. Such dir doch lieber etwas anderes im Laden aus.“'
      ],
      correct: 1,
      explanation: 'Du unterstützt Tommy darin, er selbst zu sein, und bietest Rückhalt an. „Nur zu Hause“ klingt fürsorglich, vermittelt aber, dass etwas mit ihm nicht stimmt. Farben haben kein Geschlecht.'
    },
    {
      id: 'emp-30', difficulty: 3,
      question: 'Tommys Freund erzählt bei euch am Tisch, dass sein Vater arbeitslos geworden ist. Tommy platzt heraus: „Dann seid ihr ja jetzt arm!“',
      answers: [
        'Ich sage freundlich: „Das ist für eure Familie bestimmt nicht leicht“ und lenke das Gespräch sanft weiter.',
        'Ich lache kurz auf, damit die Situation nicht so peinlich wird.',
        'Ich spreche später allein mit Tommy darüber, wie sich so ein Satz für seinen Freund anfühlt.'
      ],
      correct: [0, 2],
      explanation: 'Hier waren zwei Antworten richtig: Im Moment hilft ein freundlicher Satz an den Freund, später das Gespräch mit Tommy unter vier Augen. Ein Lachen kann der Freund als Auslachen verstehen.'
    }
  ]
});
