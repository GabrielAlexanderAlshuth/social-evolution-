/**
 * Social Evolution – Fragenkatalog
 * ---------------------------------
 * 50 Fragen, 10 pro Kategorie. Jede Frage hat genau drei Antworten.
 *
 * Aufbau einer Frage:
 *   id          eindeutige Kennung (z. B. "emp-01")
 *   category    eine der Kategorie-IDs aus logic.js
 *   question    die Situation (aus Sicht eines Erziehungsberechtigten)
 *   answers     genau drei Antworttexte
 *   correct     Index (0–2) der richtigen Antwort in "answers"
 *   explanation verständliche Erklärung, die nach der Antwort erscheint
 *
 * Die Reihenfolge der Antworten wird im Spiel zufällig gemischt –
 * es ist also egal, an welcher Stelle die richtige Antwort hier steht.
 */
(function (root, factory) {
  const data = factory();
  if (typeof module === 'object' && module.exports) module.exports = data;
  else root.SOCIAL_QUESTIONS = data;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    /* ============================ EMPATHIE ============================ */
    {
      id: 'emp-01',
      category: 'empathie',
      question: 'Tommy (6) weint, weil sein hoher Turm aus Bauklötzen umgefallen ist. Wie reagierst du?',
      answers: [
        'Ich setze mich zu ihm und sage: „Du bist richtig enttäuscht, oder? Du hast dir so viel Mühe gegeben.“',
        '„Das ist doch kein Grund zu weinen. Bau ihn einfach nochmal.“',
        'Ich baue den Turm schnell selbst wieder auf, damit er aufhört zu weinen.'
      ],
      correct: 0,
      explanation: 'Wenn du Tommys Gefühl in Worte fasst („Du bist enttäuscht“), lernt er, seine Gefühle zu verstehen – und fühlt sich ernst genommen. Abwerten zeigt ihm, dass Gefühle falsch sind. Das Problem sofort für ihn zu lösen, nimmt ihm die Chance, es selbst zu schaffen.'
    },
    {
      id: 'emp-02',
      category: 'empathie',
      question: 'Tommy erzählt lachend, dass ein Mitschüler beim Sport hingefallen ist und alle gelacht haben. Wie reagierst du?',
      answers: [
        'Ich lache mit – Kinder sind halt so.',
        'Ich frage ihn: „Wie hättest du dich gefühlt, wenn alle über dich gelacht hätten?“',
        'Ich schimpfe laut und verbiete ihm eine Woche lang das Tablet.'
      ],
      correct: 1,
      explanation: 'Mit der Frage nach seinem eigenen Gefühl lädst du Tommy ein, die Perspektive zu wechseln. Genau das ist der Kern von Empathie. Mitlachen bestätigt das Verhalten, und eine harte Strafe ohne Gespräch erklärt ihm nicht, warum es verletzend war.'
    },
    {
      id: 'emp-03',
      category: 'empathie',
      question: 'Tommys Oma liegt krank im Bett. Tommy will sie nicht besuchen, weil es dort „so langweilig“ ist. Was tust du?',
      answers: [
        '„Dann bleibst du eben zu Hause – Hauptsache, es gibt kein Theater.“',
        '„Du kommst mit. Diskussion beendet!“',
        'Ich erkläre ihm, wie sehr Oma sich über Besuch freut, und wir überlegen, was er ihr mitbringen oder vorlesen könnte.'
      ],
      correct: 2,
      explanation: 'Wenn Tommy versteht, was der Besuch für Oma bedeutet, und selbst etwas beitragen darf, wird aus der Pflicht eine Herzensangelegenheit. So lernt er, an die Bedürfnisse anderer zu denken – ganz ohne Zwang.'
    },
    {
      id: 'emp-04',
      category: 'empathie',
      question: 'Tommy erzählt, dass ein neues Kind in seiner Klasse kaum Deutsch spricht und in der Pause immer allein sitzt. Wie reagierst du?',
      answers: [
        'Ich frage Tommy, wie sich das Kind wohl fühlt, und ermutige ihn, es zum Spielen einzuladen.',
        '„Darum muss sich die Lehrerin kümmern, nicht du.“',
        '„Halte dich lieber fern, ihr versteht euch ja sowieso nicht.“'
      ],
      correct: 0,
      explanation: 'Du hilfst Tommy, sich in die Lage des neuen Kindes zu versetzen, und zeigst ihm, dass er selbst etwas bewirken kann. Spielen klappt auch ohne viele Worte – und Tommy lernt, dass Freundlichkeit keine Sprache braucht.'
    },
    {
      id: 'emp-05',
      category: 'empathie',
      question: 'Tommys Hamster ist gestorben. Tommy ist sehr traurig. Was machst du?',
      answers: [
        'Ich kaufe sofort einen neuen Hamster, damit er sich besser fühlt.',
        'Ich nehme seine Trauer ernst, wir sprechen über schöne Erinnerungen und verabschieden uns gemeinsam vom Hamster.',
        '„Ach komm, das war doch nur ein Hamster.“'
      ],
      correct: 1,
      explanation: 'Trauer braucht Raum. Wenn ihr gemeinsam Abschied nehmt und euch erinnert, lernt Tommy, mit Verlust umzugehen. Ein schneller Ersatz überspielt das Gefühl, und kleinreden verletzt ihn zusätzlich.'
    },
    {
      id: 'emp-06',
      category: 'empathie',
      question: 'Tommy hat seinem kleinen Bruder das Lieblingsauto weggenommen. Der Kleine weint. Wie reagierst du?',
      answers: [
        'Ich nehme Tommy das Auto wortlos weg und gebe es dem Kleinen.',
        'Ich ignoriere es – das müssen die beiden unter sich klären.',
        'Ich bitte Tommy, seinen Bruder anzuschauen: „Was glaubst du, wie es ihm gerade geht?“ – dann suchen wir gemeinsam eine Lösung.'
      ],
      correct: 2,
      explanation: 'Tommy soll die Folgen seines Handelns bewusst wahrnehmen. Der Blick auf den weinenden Bruder weckt Mitgefühl. Wortloses Eingreifen erklärt nichts, und Ignorieren lässt den Kleinen allein.'
    },
    {
      id: 'emp-07',
      category: 'empathie',
      question: 'Tommy erzählt, dass sein Freund traurig ist, weil sich dessen Eltern trennen. Tommy weiß nicht, was er tun soll. Was rätst du ihm?',
      answers: [
        '„Zuhören und für ihn da sein hilft oft mehr als jeder Ratschlag.“',
        '„Am besten sprichst du das gar nicht an, sonst wird es peinlich.“',
        '„Sag ihm, das passiert vielen, er soll sich nicht so anstellen.“'
      ],
      correct: 0,
      explanation: 'Echte Empathie heißt: da sein und zuhören. Tommy muss das Problem nicht lösen. Schweigen kann sich für den Freund wie Desinteresse anfühlen, und „Stell dich nicht so an“ macht sein Gefühl klein.'
    },
    {
      id: 'emp-08',
      category: 'empathie',
      question: 'Im Supermarkt zeigt Tommy mit dem Finger auf einen Mann im Rollstuhl und starrt ihn an. Wie reagierst du?',
      answers: [
        'Ich ziehe ihn hektisch weg und zische: „Das macht man nicht!“',
        'Ich erkläre ihm ruhig, dass Anstarren unangenehm sein kann, und beantworte später offen seine Fragen.',
        'Ich tue so, als hätte ich nichts bemerkt.'
      ],
      correct: 1,
      explanation: 'Kinder sind neugierig – das ist normal. Wenn du ruhig erklärst und seine Fragen offen beantwortest, lernt Tommy Respekt statt Scham oder Angst. Hektisches Wegziehen vermittelt, dass Behinderung etwas „Schlimmes“ ist.'
    },
    {
      id: 'emp-09',
      category: 'empathie',
      question: 'Tommy plant seinen Geburtstag und will ein Kind aus der Klasse nicht einladen, weil es „komisch“ sei. Was tust du?',
      answers: [
        'Ich lade das Kind heimlich selbst ein.',
        '„Lade ein, wen du willst – die anderen sind egal.“',
        'Ich frage nach, was er mit „komisch“ meint, und wir überlegen, wie es sich anfühlt, als Einziger nicht eingeladen zu sein.'
      ],
      correct: 2,
      explanation: 'Du nimmst Tommys Sicht ernst und regst ihn gleichzeitig zum Perspektivwechsel an. Die Entscheidung bleibt bei ihm, aber er trifft sie bewusster. Heimliches Einladen untergräbt sein Vertrauen, Gleichgültigkeit lehrt ihm nichts.'
    },
    {
      id: 'emp-10',
      category: 'empathie',
      question: 'Tommy (14) kommt schlecht gelaunt aus der Schule und knallt seine Zimmertür zu. Wie reagierst du?',
      answers: [
        'Ich gebe ihm kurz Raum und sage später: „Ich merke, dass dich etwas beschäftigt. Wenn du reden willst, bin ich da.“',
        'Ich reiße die Tür auf und verlange sofort eine Erklärung.',
        '„Mit dieser Laune brauchst du heute nicht zum Abendessen zu kommen.“'
      ],
      correct: 0,
      explanation: 'Jugendliche brauchen oft erst Abstand, bevor sie reden können. Ein offenes Gesprächsangebot zeigt Verständnis, ohne Druck zu machen. Konfrontation oder Strafe verschließen ihn eher.'
    },

    /* ========================= KOMMUNIKATION ========================= */
    {
      id: 'kom-01',
      category: 'kommunikation',
      question: 'Beim Abendessen redet Tommy ständig dazwischen, wenn andere erzählen. Wie reagierst du?',
      answers: [
        'Ich rede einfach lauter, damit man mich trotzdem hört.',
        '„Halt endlich mal den Mund!“',
        'Ich erkläre die Regel „Einer spricht, die anderen hören zu“ und lobe ihn, wenn er wartet.'
      ],
      correct: 2,
      explanation: 'Klare Gesprächsregeln und Lob für das gewünschte Verhalten helfen Tommy, das Zuhören zu üben. Lauter werden zeigt ihm, dass sich der Lauteste durchsetzt, und Anschreien verletzt.'
    },
    {
      id: 'kom-02',
      category: 'kommunikation',
      question: 'Tommy erzählt dir begeistert von seinem neuen Videospiel. Du bist sehr müde. Was tust du?',
      answers: [
        'Ich nicke und schaue nebenbei auf mein Handy.',
        '„Ich sehe, wie sehr dich das begeistert! Ich bin gerade sehr müde – erzählst du mir nach dem Essen mehr davon?“',
        '„Das interessiert mich nicht.“'
      ],
      correct: 1,
      explanation: 'Ehrlich sagen, wie es dir geht, und trotzdem Interesse zeigen – das ist gute Kommunikation. Tommy fühlt sich wertgeschätzt. Halbherziges Zuhören merkt er sofort, und Desinteresse kränkt ihn.'
    },
    {
      id: 'kom-03',
      category: 'kommunikation',
      question: 'Du findest einen Test mit einer schlechten Note, den Tommy versteckt hat. Wie sprichst du ihn an?',
      answers: [
        'Ruhig: „Ich habe den Test gefunden. Ich bin nicht sauer – ich möchte verstehen, was los war.“',
        'Ich werde laut und gebe ihm sofort zwei Wochen Hausarrest.',
        'Ich sage gar nichts und tue so, als hätte ich nichts gesehen.'
      ],
      correct: 0,
      explanation: 'Tommy hat den Test versteckt, weil er Angst hatte. Ein ruhiges Gespräch baut diese Angst ab und schafft Vertrauen – so kommt er beim nächsten Mal von selbst. Wut bestätigt seine Angst, Schweigen löst nichts.'
    },
    {
      id: 'kom-04',
      category: 'kommunikation',
      question: 'Tommys Zimmer ist wieder voller Spielsachen auf dem Boden. Welche Aussage ist am hilfreichsten?',
      answers: [
        '„Du bist so ein Chaot! Immer das Gleiche mit dir!“',
        'Ich räume selbst auf und beschwere mich bei anderen über ihn.',
        '„Ich ärgere mich, wenn ich über Spielsachen stolpere. Ich wünsche mir, dass du sie abends wegräumst.“'
      ],
      correct: 2,
      explanation: 'Das ist eine „Ich-Botschaft“: Du beschreibst dein Gefühl und deinen Wunsch, statt Tommy als Person anzugreifen. So kann er zuhören, ohne sich zu verteidigen. „Du bist…“-Vorwürfe erzeugen Gegenwehr.'
    },
    {
      id: 'kom-05',
      category: 'kommunikation',
      question: 'Tommy benutzt ein Schimpfwort, das er von älteren Kindern gehört hat. Wie reagierst du?',
      answers: [
        'Ich frage ihn, ob er weiß, was das Wort bedeutet, und erkläre ruhig, warum es andere verletzt.',
        'Ich lache, weil es aus Kindermund so lustig klingt.',
        'Ich schreie ihn an und schicke ihn auf sein Zimmer.'
      ],
      correct: 0,
      explanation: 'Oft wissen Kinder gar nicht, was ein Wort bedeutet. Wenn du erklärst, statt zu schimpfen, versteht Tommy, warum Worte verletzen können. Lachen belohnt das Wort, Schreien macht es nur noch spannender.'
    },
    {
      id: 'kom-06',
      category: 'kommunikation',
      question: 'Tommy will dir etwas Wichtiges erzählen, stockt aber und sucht nach Worten. Was tust du?',
      answers: [
        'Ich beende seine Sätze für ihn, damit es schneller geht.',
        'Ich schaue ihn an, warte geduldig und sage: „Lass dir ruhig Zeit.“',
        '„Komm mal auf den Punkt.“'
      ],
      correct: 1,
      explanation: 'Geduld und Blickkontakt zeigen Tommy: Du bist mir wichtig. So traut er sich, auch schwierige Dinge auszusprechen. Wer Sätze vorwegnimmt oder drängelt, nimmt ihm das Wort.'
    },
    {
      id: 'kom-07',
      category: 'kommunikation',
      question: 'Tommy (12) möchte abends länger aufbleiben und bringt Argumente vor. Wie reagierst du?',
      answers: [
        '„Weil ich es sage – Schluss!“',
        'Ich gebe sofort nach, um Streit zu vermeiden.',
        'Ich höre mir seine Argumente an, erkläre meine Sicht, und wir suchen einen Kompromiss (z. B. am Wochenende länger).'
      ],
      correct: 2,
      explanation: 'Aushandeln ist eine wichtige Kommunikationsfähigkeit. Tommy lernt: Gute Argumente werden gehört, und am Ende findet man eine Lösung, mit der beide leben können. Machtwort oder sofortiges Nachgeben verhindern das.'
    },
    {
      id: 'kom-08',
      category: 'kommunikation',
      question: 'Tommys Lehrerin ruft an: Tommy habe heute den Unterricht gestört. Was tust du zuerst?',
      answers: [
        'Ich höre mir zuerst Tommys Sicht an, bevor ich urteile – danach sprechen wir gemeinsam mit der Lehrerin.',
        'Ich glaube sofort der Lehrerin und bestrafe Tommy.',
        'Ich sage der Lehrerin, dass mein Sohn so etwas niemals tun würde.'
      ],
      correct: 0,
      explanation: 'Fair kommunizieren heißt: beide Seiten anhören. Tommy fühlt sich ernst genommen, und du bekommst ein vollständiges Bild. Vorschnelles Urteilen – in die eine oder andere Richtung – verhindert eine echte Lösung.'
    },
    {
      id: 'kom-09',
      category: 'kommunikation',
      question: 'Tommy hat in den Klassenchat eine gemeine Nachricht über einen Mitschüler geschrieben. Wie reagierst du?',
      answers: [
        'Ich nehme ihm das Handy für immer weg.',
        'Ich spreche mit ihm darüber, dass hinter jedem Bildschirm ein Mensch sitzt, und er entschuldigt sich bei dem Mitschüler.',
        '„Im Internet schreibt doch jeder so.“'
      ],
      correct: 1,
      explanation: 'Online-Kommunikation hat echte Folgen. Tommy soll verstehen, wie seine Worte wirken, und Verantwortung übernehmen. Ein Handyverbot ohne Gespräch erklärt nichts, und Verharmlosen macht Cybermobbing normal.'
    },
    {
      id: 'kom-10',
      category: 'kommunikation',
      question: 'Tommy fragt dich: „Warum ist der Himmel eigentlich blau?“ – und du weißt die Antwort nicht genau. Was sagst du?',
      answers: [
        '„Frag nicht so viel.“',
        'Ich erfinde schnell irgendeine Antwort.',
        '„Gute Frage! Ich weiß es nicht genau – lass es uns zusammen herausfinden.“'
      ],
      correct: 2,
      explanation: 'Ehrlichkeit ist ein starkes Vorbild: Auch Erwachsene wissen nicht alles. Gemeinsam nachzuschauen, zeigt Tommy, dass Fragen erwünscht sind. Abwimmeln bremst seine Neugier, und Erfundenes untergräbt dein Vertrauen.'
    },

    /* ========================== TEAMFÄHIGKEIT ========================== */
    {
      id: 'team-01',
      category: 'team',
      question: 'Beim Fußballtraining will Tommy immer selbst aufs Tor schießen und spielt nie ab. Was sagst du ihm?',
      answers: [
        'Ich erkläre ihm, dass ein Team gemeinsam stärker ist, und lobe ihn, wenn er einen guten Pass spielt.',
        '„Richtig so – du bist der Beste, die anderen sind sowieso schlechter.“',
        'Ich melde ihn vom Fußball ab.'
      ],
      correct: 0,
      explanation: 'Tommy lernt, dass Erfolg im Team entsteht. Lob für das Abspielen verstärkt genau das gewünschte Verhalten. Ihn als „den Besten“ zu feiern, macht ihn zum Einzelkämpfer, und Abmelden nimmt ihm die Lernchance.'
    },
    {
      id: 'team-02',
      category: 'team',
      question: 'Tommy beschwert sich, dass er bei der Gruppenarbeit in der Schule alles allein machen muss. Wie hilfst du ihm?',
      answers: [
        '„Dann mach es eben allein – dann wird es wenigstens gut.“',
        'Wir überlegen gemeinsam, wie er die Aufgaben in der Gruppe fair aufteilen und das Problem ansprechen kann.',
        'Ich rufe die Eltern der anderen Kinder an und beschwere mich.'
      ],
      correct: 1,
      explanation: 'Gute Teamarbeit braucht klare Aufgabenverteilung. Wenn Tommy lernt, das selbst anzusprechen, stärkt das seine Teamfähigkeit und sein Selbstvertrauen. Alles allein zu machen oder dich einmischen zu lassen, löst das Problem nicht.'
    },
    {
      id: 'team-03',
      category: 'team',
      question: 'Nach dem Familiengrillen räumen alle auf – nur Tommy will lieber weiterspielen. Was tust du?',
      answers: [
        'Ich lasse ihn spielen – ohne ihn geht es sowieso schneller.',
        'Ich drohe ihm mit Taschengeldentzug.',
        'Ich gebe ihm eine feste Aufgabe, erkläre, dass wir als Familie ein Team sind, und bedanke mich danach für seine Hilfe.'
      ],
      correct: 2,
      explanation: 'Eine klare, machbare Aufgabe gibt Tommy das Gefühl, dazuzugehören und gebraucht zu werden. Das Dankeschön zeigt, dass sein Beitrag zählt. Drohungen erzeugen nur Widerstand, und Wegschicken lehrt ihn nichts über Gemeinschaft.'
    },
    {
      id: 'team-04',
      category: 'team',
      question: 'Tommy verliert beim Brettspiel und wirft wütend die Spielfiguren um. Wie reagierst du?',
      answers: [
        'Ich lasse ihn ab jetzt immer gewinnen.',
        'Ich bleibe ruhig, benenne seinen Ärger und erkläre, dass ein Spiel nur Spaß macht, wenn alle fair bleiben – auch beim Verlieren.',
        'Ich spiele nie wieder mit ihm.'
      ],
      correct: 1,
      explanation: 'Verlieren zu lernen ist wichtig für jedes Team. Du zeigst Verständnis für den Frust, setzt aber eine klare Grenze. Immer gewinnen lassen nimmt ihm die Übung, und Spielverbot nimmt ihm die Gemeinschaft.'
    },
    {
      id: 'team-05',
      category: 'team',
      question: 'Tommys Mannschaft hat verloren. Er schimpft: „Nur wegen Ben haben wir verloren!“ Was sagst du?',
      answers: [
        '„Ihr gewinnt und verliert als Team. Was könnt ihr beim nächsten Mal gemeinsam besser machen?“',
        '„Stimmt, Ben ist echt schlecht.“',
        '„Fußball ist doch sowieso unwichtig.“'
      ],
      correct: 0,
      explanation: 'In einem Team trägt niemand allein die Schuld. Mit der Frage nach dem gemeinsamen Verbessern lenkst du Tommys Blick nach vorne. Beim Schuldzuweisen mitzumachen schadet Ben und dem Teamgeist.'
    },
    {
      id: 'team-06',
      category: 'team',
      question: 'Tommy bekommt im Schul-Theaterstück nur eine kleine Rolle und ist enttäuscht. Wie reagierst du?',
      answers: [
        'Ich beschwere mich bei der Lehrerin, dass er die Hauptrolle verdient hat.',
        '„Dann mach halt gar nicht mit.“',
        'Ich zeige Verständnis für seine Enttäuschung und erkläre, dass jede Rolle wichtig ist, damit das Stück gelingt.'
      ],
      correct: 2,
      explanation: 'Ein Theaterstück funktioniert nur, wenn alle ihren Teil beitragen – egal wie groß. Tommy lernt, dass sein Beitrag für das Ganze zählt. Beschwerden oder Aufgeben vermitteln das Gegenteil.'
    },
    {
      id: 'team-07',
      category: 'team',
      question: 'Tommy und seine Schwester sollen zusammen einen Kuchen backen, streiten aber, wer was machen darf. Was tust du?',
      answers: [
        'Ich backe den Kuchen lieber allein.',
        'Ich helfe ihnen, die Aufgaben aufzuteilen (einer wiegt ab, einer rührt) und sich abzuwechseln.',
        'Ich bestimme, dass der Ältere das Sagen hat.'
      ],
      correct: 1,
      explanation: 'Mit einer fairen Aufgabenverteilung erleben beide, wie Zusammenarbeit funktioniert – und haben am Ende einen gemeinsamen Erfolg. Selbst machen oder einen zum Chef zu machen, verhindert echtes Teamwork.'
    },
    {
      id: 'team-08',
      category: 'team',
      question: 'Tommy hat für ein Schulprojekt eine tolle Idee, die anderen in der Gruppe wollen aber etwas anderes. Was rätst du ihm?',
      answers: [
        '„Erkläre deine Idee gut – aber hör dir auch die anderen an. Vielleicht könnt ihr die Ideen verbinden.“',
        '„Setz dich durch, deine Idee ist die beste.“',
        '„Sag lieber nichts, sonst gibt es nur Streit.“'
      ],
      correct: 0,
      explanation: 'Teamfähigkeit heißt, die eigene Meinung einzubringen und offen für andere zu bleiben. Oft entstehen die besten Ergebnisse aus kombinierten Ideen. Durchsetzen oder Schweigen schadet der Gruppe.'
    },
    {
      id: 'team-09',
      category: 'team',
      question: 'Ein Mitschüler in Tommys Gruppe arbeitet langsamer, und Tommy ist genervt. Was sagst du?',
      answers: [
        '„Schmeißt ihn halt aus der Gruppe.“',
        '„Mach seine Aufgaben einfach mit.“',
        '„Was kann er denn besonders gut? Wie könnt ihr seine Stärken in der Gruppe nutzen?“'
      ],
      correct: 2,
      explanation: 'Jeder Mensch hat Stärken. Ein gutes Team verteilt Aufgaben so, dass jeder sein Bestes geben kann. Ausschließen verletzt, und alles übernehmen überfordert Tommy und lässt den Mitschüler außen vor.'
    },
    {
      id: 'team-10',
      category: 'team',
      question: 'Tommy hat bei einem Gruppenprojekt einen Fehler gemacht und traut sich nicht, es den anderen zu sagen. Was rätst du ihm?',
      answers: [
        '„Schieb es einfach auf jemand anderen.“',
        '„Steh offen dazu – Fehler zugeben schafft Vertrauen, und gemeinsam könnt ihr ihn korrigieren.“',
        '„Sag einfach nichts, vielleicht merkt es keiner.“'
      ],
      correct: 1,
      explanation: 'Ehrlichkeit ist die Basis für Vertrauen im Team. Wer Fehler zugibt, zeigt Verantwortung – und das Team kann gemeinsam eine Lösung finden. Verschweigen oder Abschieben zerstört Vertrauen.'
    },

    /* ========================= KONFLIKTLÖSUNG ========================= */
    {
      id: 'konf-01',
      category: 'konflikt',
      question: 'Auf dem Spielplatz streiten Tommy und sein Freund um die Schaukel. Es wird geschubst. Was tust du?',
      answers: [
        'Ich stoppe das Schubsen und helfe beiden, eine Lösung zu finden – z. B. abwechselnd schaukeln und bis 50 zählen.',
        '„Wer zuerst da war, hat recht.“',
        'Ich lasse sie das allein ausraufen.'
      ],
      correct: 0,
      explanation: 'Zuerst Sicherheit (Schubsen stoppen), dann gemeinsam eine faire Lösung finden. So lernen beide, Konflikte ohne Gewalt zu lösen. „Wer zuerst kommt“ schafft Verlierer, und Ausraufen lassen kann gefährlich werden.'
    },
    {
      id: 'konf-02',
      category: 'konflikt',
      question: 'Tommy kommt nach Hause: Ein Kind hat ihn gehauen. Er fragt: „Soll ich morgen zurückhauen?“ Was antwortest du?',
      answers: [
        '„Klar, hau zurück – lass dir nichts gefallen!“',
        '„Ach, so was passiert halt.“',
        '„Sag laut STOPP, geh weg und hol dir Hilfe bei einem Erwachsenen. Zurückhauen macht es meist schlimmer.“'
      ],
      correct: 2,
      explanation: 'Tommy braucht eine klare Strategie, die ihn schützt, ohne Gewalt zu fördern: Grenze setzen, Abstand nehmen, Hilfe holen. Zurückhauen führt oft zu mehr Gewalt, und Verharmlosen lässt ihn allein.'
    },
    {
      id: 'konf-03',
      category: 'konflikt',
      question: 'Tommy und seine Schwester streiten lautstark um die Fernbedienung. Was tust du?',
      answers: [
        'Wer am lautesten ist, bekommt die Fernbedienung – Hauptsache, es ist Ruhe.',
        'Ich lasse beide ihre Sicht erzählen und bitte sie, selbst einen fairen Vorschlag zu machen.',
        'Ich entscheide immer für die Jüngere, weil sie jünger ist.'
      ],
      correct: 1,
      explanation: 'Wenn beide gehört werden und selbst eine Lösung finden, lernen sie, Konflikte eigenständig zu lösen. Lautstärke zu belohnen fördert Geschrei, und einseitige Parteinahme wirkt unfair.'
    },
    {
      id: 'konf-04',
      category: 'konflikt',
      question: 'Tommy ist so wütend, dass er schreit und mit den Fäusten auf den Tisch haut. Wie reagierst du?',
      answers: [
        'Ich bleibe ruhig, helfe ihm, sich zu beruhigen (z. B. tief durchatmen), und wir sprechen erst danach über das Problem.',
        'Ich schreie noch lauter zurück.',
        'Ich gebe ihm, was er will, damit er aufhört.'
      ],
      correct: 0,
      explanation: 'In starker Wut kann niemand klar denken. Erst beruhigen, dann reden – das ist eine der wichtigsten Konfliktregeln. Deine Ruhe ist dabei ein Vorbild. Zurückschreien heizt an, Nachgeben belohnt den Wutanfall.'
    },
    {
      id: 'konf-05',
      category: 'konflikt',
      question: 'Tommy und sein bester Freund haben sich zerstritten und reden nicht mehr miteinander. Was tust du?',
      answers: [
        '„Such dir halt einen neuen Freund.“',
        'Ich rufe die Mutter des Freundes an und kläre das für ihn.',
        'Ich helfe Tommy zu überlegen, was passiert ist, welchen Anteil er selbst hatte und wie er den ersten Schritt machen könnte.'
      ],
      correct: 2,
      explanation: 'Du unterstützt Tommy, den Konflikt selbst zu lösen – und auch die eigene Rolle zu sehen. Das stärkt ihn für die Zukunft. Freundschaften einfach aufzugeben oder alles für ihn zu regeln, nimmt ihm diese Erfahrung.'
    },
    {
      id: 'konf-06',
      category: 'konflikt',
      question: 'Du und Tommy (15) streitet über seine Handyzeit. Der Streit wird immer lauter. Was tust du?',
      answers: [
        'Ich setze mich durch, egal wie – ich bin schließlich der Erwachsene.',
        'Ich schlage eine Pause vor: „Wir sind beide wütend. Lass uns in einer Stunde in Ruhe weiterreden.“ Dann suchen wir gemeinsam Regeln.',
        'Ich sage gekränkt „Mach doch, was du willst“ und rede tagelang nicht mit ihm.'
      ],
      correct: 1,
      explanation: 'Eine Pause verhindert, dass der Streit eskaliert. Danach können beide sachlich reden und gemeinsame Regeln finden – die hält ein Jugendlicher viel eher ein. Machtkampf oder Schweigen beschädigen eure Beziehung.'
    },
    {
      id: 'konf-07',
      category: 'konflikt',
      question: 'Tommy hat beim Fußballspielen versehentlich das Fenster der Nachbarin beschädigt. Was tust du?',
      answers: [
        'Wir tun so, als wäre nichts gewesen.',
        'Ich entschuldige mich allein bei der Nachbarin, Tommy bleibt zu Hause.',
        'Ich gehe mit Tommy zur Nachbarin, er entschuldigt sich, und wir besprechen die Wiedergutmachung – er beteiligt sich z. B. mit Taschengeld.'
      ],
      correct: 2,
      explanation: 'Verantwortung übernehmen und wiedergutmachen – so werden Konflikte fair gelöst. Tommy lernt, dass Fehler passieren, man aber dafür einsteht. Vertuschen oder alles für ihn übernehmen bringt ihm das nicht bei.'
    },
    {
      id: 'konf-08',
      category: 'konflikt',
      question: 'Tommy behauptet, seine Schwester habe seinen Stift kaputt gemacht. Sie streitet es ab. Du hast nichts gesehen. Was tust du?',
      answers: [
        'Ich urteile nicht vorschnell, höre beide an und konzentriere mich auf eine Lösung statt auf die Schuldfrage.',
        'Ich glaube Tommy, weil er der Ältere ist.',
        'Ich bestrafe sicherheitshalber beide.'
      ],
      correct: 0,
      explanation: 'Wenn die Schuld unklar ist, hilft es, nach vorne zu schauen: Wie lösen wir das jetzt? So fühlt sich niemand ungerecht behandelt. Vorschnelle Urteile oder Strafen für alle wirken unfair.'
    },
    {
      id: 'konf-09',
      category: 'konflikt',
      question: 'Tommy erzählt, dass er in der Schule seit Wochen ausgelacht und ausgeschlossen wird. Was tust du?',
      answers: [
        '„Ignorier die einfach, dann hören sie von allein auf.“',
        'Ich nehme ihn ernst, sichere ihm meine Unterstützung zu und suche mit ihm das Gespräch mit der Lehrkraft oder der Schulsozialarbeit.',
        'Ich stelle die Kinder morgen selbst auf dem Schulhof zur Rede.'
      ],
      correct: 1,
      explanation: 'Mobbing ist kein normaler Streit – Tommy braucht Schutz und Erwachsene, die gemeinsam handeln. Die Schule hat dafür Fachleute. Ignorieren hilft bei Mobbing selten, und eigenmächtiges Eingreifen kann die Lage verschlimmern.'
    },
    {
      id: 'konf-10',
      category: 'konflikt',
      question: 'Nach einem Streit murmelt Tommy genervt „Tschuldigung“. Wie reagierst du?',
      answers: [
        '„Hauptsache, du hast es gesagt.“',
        'Er muss die Entschuldigung zur Strafe zehnmal aufschreiben.',
        'Ich erkläre, dass eine echte Entschuldigung bedeutet, zu sagen, was einem leidtut, und wie man es wiedergutmachen kann.'
      ],
      correct: 2,
      explanation: 'Eine ehrliche Entschuldigung benennt den Fehler und zeigt den Willen zur Wiedergutmachung. Das versöhnt wirklich. Ein dahingemurmeltes Wort reicht nicht, und Strafarbeiten machen Entschuldigungen zur lästigen Pflicht.'
    },

    /* ========================== RÜCKSICHTNAHME ========================== */
    {
      id: 'rueck-01',
      category: 'ruecksicht',
      question: 'Tommy hört laut Musik, während seine kleine Schwester ihren Mittagsschlaf macht. Was tust du?',
      answers: [
        'Ich erinnere ihn freundlich daran, dass seine Schwester schläft, und schlage Kopfhörer vor.',
        'Ich nehme ihm die Lautsprecherbox ohne Erklärung weg.',
        'Ich lasse ihn – es ist schließlich sein Zimmer.'
      ],
      correct: 0,
      explanation: 'Tommy hat nicht böse gehandelt, er hat nur nicht daran gedacht. Ein freundlicher Hinweis mit Lösungsvorschlag zeigt ihm, wie er Rücksicht nehmen und trotzdem Musik hören kann.'
    },
    {
      id: 'rueck-02',
      category: 'ruecksicht',
      question: 'Im vollen Bus steht eine ältere Frau mit Gehstock. Tommy sitzt. Was tust du?',
      answers: [
        'Nichts – wir haben schließlich auch bezahlt.',
        'Ich ermutige Tommy, seinen Platz anzubieten, und gehe selbst mit gutem Beispiel voran.',
        'Ich ziehe ihn vor allen Leuten hoch und schimpfe.'
      ],
      correct: 1,
      explanation: 'Kinder lernen Rücksichtnahme vor allem durch Vorbilder. Wenn Tommy selbst den Platz anbietet, erlebt er, wie gut sich Hilfsbereitschaft anfühlt. Bloßstellen vor anderen beschämt ihn nur.'
    },
    {
      id: 'rueck-03',
      category: 'ruecksicht',
      question: 'Tommy isst den letzten Keks, obwohl seine Geschwister auch noch einen wollten. Wie reagierst du?',
      answers: [
        '„Pech für die anderen – wer zuerst kommt …“',
        'Er bekommt ab jetzt gar keine Kekse mehr.',
        'Ich spreche an, dass es fair ist, vorher zu fragen oder zu teilen, und wir überlegen, wie er das beim nächsten Mal macht.'
      ],
      correct: 2,
      explanation: 'Rücksicht bedeutet, an die anderen zu denken, bevor man handelt. Gemeinsam eine Lösung für das nächste Mal zu finden, ist nachhaltiger als eine übertriebene Strafe – und Gleichgültigkeit lehrt ihn gar nichts.'
    },
    {
      id: 'rueck-04',
      category: 'ruecksicht',
      question: 'Nach dem Picknick im Park lässt Tommy seine Verpackungen auf der Wiese liegen. Was tust du?',
      answers: [
        'Ich bitte ihn, den Müll mitzunehmen, und erkläre, dass andere den Park auch sauber genießen möchten.',
        'Ich hebe den Müll still selbst auf.',
        '„Dafür gibt es doch Leute, die das wegräumen.“'
      ],
      correct: 0,
      explanation: 'Rücksicht gilt auch für Menschen, die wir nicht kennen, und für die Umwelt. Wenn Tommy seinen Müll selbst wegräumt, übernimmt er Verantwortung. Wortloses Aufräumen nimmt ihm diese Erfahrung.'
    },
    {
      id: 'rueck-05',
      category: 'ruecksicht',
      question: 'Tommy unterbricht dich ständig, wenn du telefonierst. Was tust du?',
      answers: [
        'Ich lege jedes Mal sofort auf, wenn er etwas will.',
        'Wir vereinbaren ein Zeichen: Er legt seine Hand auf meinen Arm, ich nicke und bin nach dem Telefonat ganz für ihn da.',
        'Ich schicke ihn wütend aus dem Zimmer.'
      ],
      correct: 1,
      explanation: 'Mit einem vereinbarten Zeichen lernt Tommy zu warten – und weiß trotzdem, dass er gesehen wird. Das übt Rücksichtnahme auf beiden Seiten. Sofort auflegen lehrt ihn, dass er immer Vorrang hat.'
    },
    {
      id: 'rueck-06',
      category: 'ruecksicht',
      question: 'Tommy macht sich über die altmodische Kleidung eines Mitschülers lustig. Wie reagierst du?',
      answers: [
        'Ich lache mit und sage, dass die Kleidung wirklich komisch klingt.',
        '„Hauptsache, dir passiert so etwas nicht.“',
        'Ich erkläre, dass jeder Mensch anders ist und Respekt verdient – egal, was er trägt oder wie er aussieht.'
      ],
      correct: 2,
      explanation: 'Respekt vor Unterschieden ist ein Kern von Rücksichtnahme. Vielleicht kann sich die Familie des Mitschülers keine neuen Sachen leisten. Mitlachen oder Abgrenzen bestärkt Tommy darin, andere herabzusetzen.'
    },
    {
      id: 'rueck-07',
      category: 'ruecksicht',
      question: 'Tommy spielt im Treppenhaus Fußball. Die Nachbarin beschwert sich über den Lärm. Was tust du?',
      answers: [
        'Ich erkläre Tommy, dass Nachbarn Ruhe brauchen, wir suchen einen besseren Ort zum Spielen, und er entschuldigt sich bei ihr.',
        '„Die Nachbarin ist sowieso immer schlecht gelaunt.“',
        'Ich verbiete ihm das Fußballspielen ganz.'
      ],
      correct: 0,
      explanation: 'So wird die Nachbarin ernst genommen und Tommy darf trotzdem weiterspielen – nur am richtigen Ort. Die Nachbarin schlechtzumachen lehrt Respektlosigkeit, und ein Totalverbot ist unverhältnismäßig.'
    },
    {
      id: 'rueck-08',
      category: 'ruecksicht',
      question: 'Tommys kleine Schwester möchte mitspielen, aber Tommy und seine Freunde wollen unter sich sein. Was tust du?',
      answers: [
        'Ich zwinge Tommy, sie immer mitspielen zu lassen.',
        'Ich verstehe, dass Tommy Zeit mit Freunden braucht, und schlage einen Kompromiss vor: erst ein Spiel mit ihr, danach unter sich.',
        'Ich sage der Schwester, sie soll nicht so nerven.'
      ],
      correct: 1,
      explanation: 'Rücksichtnahme gilt in beide Richtungen: Tommy darf eigene Freunde haben, und die Schwester möchte dazugehören. Ein Kompromiss berücksichtigt beide Bedürfnisse. Zwang oder Abweisen übergeht jeweils eine Seite.'
    },
    {
      id: 'rueck-09',
      category: 'ruecksicht',
      question: 'Tommy ist erkältet und will unbedingt Opa besuchen, der gesundheitlich angeschlagen ist. Was tust du?',
      answers: [
        'Wir fahren trotzdem hin – ist ja nur eine Erkältung.',
        'Wir fahren hin, Tommy soll halt nicht so viel husten.',
        'Ich erkläre, dass wir Opa schützen wollen, schlage einen Videoanruf vor und wir besuchen ihn, sobald Tommy gesund ist.'
      ],
      correct: 2,
      explanation: 'Rücksicht heißt manchmal, auf etwas zu verzichten, um andere zu schützen. Mit dem Videoanruf bleibt die Verbindung zu Opa trotzdem bestehen. Tommy lernt, dass Fürsorge auch Vorsicht bedeutet.'
    },
    {
      id: 'rueck-10',
      category: 'ruecksicht',
      question: 'Tommy (13) hat sich ohne zu fragen die Kopfhörer seines Bruders genommen. Wie reagierst du?',
      answers: [
        'Ich mache ihm klar, dass man fremde Sachen nur mit Erlaubnis nimmt. Er gibt sie zurück und fragt beim nächsten Mal.',
        '„Unter Geschwistern gehört doch alles allen.“',
        'Ich nehme ihm zur Strafe seine eigenen Sachen weg.'
      ],
      correct: 0,
      explanation: 'Das Eigentum anderer zu respektieren, ist eine Form von Rücksichtnahme. Zurückgeben und künftig fragen ist eine klare, faire Konsequenz. „Alles gehört allen“ ignoriert die Grenzen des Bruders, und Vergeltung lehrt nur Vergeltung.'
    }
  ];
});
