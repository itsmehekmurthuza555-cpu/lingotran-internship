// Kannada + Spanish words and the picture questions for Quizora
// ===== 2. KANNADA + SPANISH WORDS =====
// Same groups, levels and 4 sets as English.
// Each word is: [English meaning, Kannada word, how Kannada sounds, Spanish word]
// The game makes the questions by itself, mixing two styles:
//   "What does ನೀರು (neeru) mean?"  ->  answers in English
//   "What is Water in Kannada?"      ->  answers in Kannada
const WORDS = {
  kids: {
    easy: [
      [ // set 1
        ['Water','ನೀರು','neeru','agua'],
        ['Milk','ಹಾಲು','haalu','leche'],
        ['Dog','ನಾಯಿ','naayi','perro'],
        ['Cat','ಬೆಕ್ಕು','bekku','gato'],
        ['Book','ಪುಸ್ತಕ','pustaka','libro'],
        ['Hand','ಕೈ','kai','mano'],
        ['Red','ಕೆಂಪು','kempu','rojo'],
        ['One','ಒಂದು','ondu','uno'],
        ['Mother','ತಾಯಿ','taayi','madre'],
        ['Rice','ಅನ್ನ','anna','arroz']
      ],
      [ // set 2
        ['Eye','ಕಣ್ಣು','kannu','ojo'],
        ['Cow','ಹಸು','hasu','vaca'],
        ['Bird','ಹಕ್ಕಿ','hakki','pájaro'],
        ['Blue','ನೀಲಿ','neeli','azul'],
        ['Two','ಎರಡು','eradu','dos'],
        ['Father','ತಂದೆ','tande','padre'],
        ['Flower','ಹೂವು','hoovu','flor'],
        ['Ball','ಚೆಂಡು','chendu','pelota'],
        ['Egg','ಮೊಟ್ಟೆ','motte','huevo'],
        ['Door','ಬಾಗಿಲು','baagilu','puerta']
      ],
      [ // set 3
        ['Nose','ಮೂಗು','moogu','nariz'],
        ['Horse','ಕುದುರೆ','kudure','caballo'],
        ['Green','ಹಸಿರು','hasiru','verde'],
        ['Three','ಮೂರು','mooru','tres'],
        ['Brother','ಸಹೋದರ','sahodara','hermano'],
        ['Banana','ಬಾಳೆಹಣ್ಣು','baalehannu','plátano'],
        ['Chair','ಕುರ್ಚಿ','kurchi','silla'],
        ['Salt','ಉಪ್ಪು','uppu','sal'],
        ['Monkey','ಕೋತಿ','koti','mono'],
        ['School','ಶಾಲೆ','shaale','escuela']
      ],
      [ // set 4
        ['Ear','ಕಿವಿ','kivi','oreja'],
        ['Elephant','ಆನೆ','aane','elefante'],
        ['Yellow','ಹಳದಿ','haladi','amarillo'],
        ['Four','ನಾಲ್ಕು','naalku','cuatro'],
        ['Sister','ಸಹೋದರಿ','sahodari','hermana'],
        ['Mango','ಮಾವಿನಹಣ್ಣು','maavinahannu','mango'],
        ['Table','ಮೇಜು','meju','mesa'],
        ['Sugar','ಸಕ್ಕರೆ','sakkare','azúcar'],
        ['Friend','ಸ್ನೇಹಿತ','snehita','amigo'],
        ['Bus','ಬಸ್','bas','autobús']
      ]
    ],
    medium: [
      [ // set 1
        ['Head','ತಲೆ','tale','cabeza'],
        ['Lion','ಸಿಂಹ','simha','león'],
        ['Black','ಕಪ್ಪು','kappu','negro'],
        ['Five','ಐದು','aidu','cinco'],
        ['Grandmother','ಅಜ್ಜಿ','ajji','abuela'],
        ['Grapes','ದ್ರಾಕ್ಷಿ','draakshi','uvas'],
        ['Bed','ಹಾಸಿಗೆ','haasige','cama'],
        ['Teacher','ಶಿಕ್ಷಕ','shikshaka','maestro'],
        ['Clothes','ಬಟ್ಟೆ','batte','ropa'],
        ['Road','ರಸ್ತೆ','raste','camino']
      ],
      [ // set 2
        ['Mouth','ಬಾಯಿ','baayi','boca'],
        ['Tiger','ಹುಲಿ','huli','tigre'],
        ['White','ಬಿಳಿ','bili','blanco'],
        ['Six','ಆರು','aaru','seis'],
        ['Grandfather','ಅಜ್ಜ','ajja','abuelo'],
        ['Orange (fruit)','ಕಿತ್ತಳೆ','kittale','naranja'],
        ['Window','ಕಿಟಕಿ','kitaki','ventana'],
        ['Doctor','ವೈದ್ಯ','vaidya','médico'],
        ['Pen','ಲೇಖನಿ','lekhani','bolígrafo'],
        ['Village','ಹಳ್ಳಿ','halli','pueblo']
      ],
      [ // set 3
        ['Leg','ಕಾಲು','kaalu','pierna'],
        ['Snake','ಹಾವು','haavu','serpiente'],
        ['Pink','ಗುಲಾಬಿ','gulaabi','rosa'],
        ['Seven','ಏಳು','elu','siete'],
        ['Baby','ಮಗು','magu','bebé'],
        ['Coconut','ತೆಂಗಿನಕಾಯಿ','tenginakaayi','coco'],
        ['Kitchen','ಅಡುಗೆಮನೆ','adugemane','cocina'],
        ['Farmer','ರೈತ','raita','granjero'],
        ['Bag','ಚೀಲ','cheela','bolsa'],
        ['Shop','ಅಂಗಡಿ','angadi','tienda']
      ],
      [ // set 4
        ['Tooth','ಹಲ್ಲು','hallu','diente'],
        ['Rabbit','ಮೊಲ','mola','conejo'],
        ['Eight','ಎಂಟು','entu','ocho'],
        ['Boy','ಹುಡುಗ','huduga','niño'],
        ['Girl','ಹುಡುಗಿ','hudugi','niña'],
        ['Onion','ಈರುಳ್ಳಿ','eerulli','cebolla'],
        ['Garden','ತೋಟ','tota','jardín'],
        ['Song','ಹಾಡು','haadu','canción'],
        ['Clock','ಗಡಿಯಾರ','gadiyaara','reloj'],
        ['Sky','ಆಕಾಶ','aakaasha','cielo']
      ]
    ],
    hard: [
      [ // set 1
        ['To eat','ತಿನ್ನು','tinnu','comer'],
        ['To drink','ಕುಡಿ','kudi','beber'],
        ['To sleep','ಮಲಗು','malagu','dormir'],
        ['Big','ದೊಡ್ಡ','dodda','grande'],
        ['Small','ಸಣ್ಣ','sanna','pequeño'],
        ['Hot','ಬಿಸಿ','bisi','caliente'],
        ['Cold','ತಣ್ಣಗೆ','tannage','frío'],
        ['To walk','ನಡೆ','nade','caminar'],
        ['Happy','ಖುಷಿ','khushi','feliz'],
        ['To read','ಓದು','oodu','leer']
      ],
      [ // set 2
        ['To write','ಬರೆ','bare','escribir'],
        ['To sing','ಹಾಡು','haadu','cantar'],
        ['To see','ನೋಡು','nodu','ver'],
        ['To come','ಬಾ','baa','venir'],
        ['To go','ಹೋಗು','hogu','ir'],
        ['Good','ಒಳ್ಳೆಯ','olleya','bueno'],
        ['New','ಹೊಸ','hosa','nuevo'],
        ['Old','ಹಳೆಯ','haleya','viejo'],
        ['Fast','ವೇಗವಾದ','vegavaada','rápido'],
        ['Tall','ಎತ್ತರ','ettara','alto']
      ],
      [ // set 3
        ['To play','ಆಡು','aadu','jugar'],
        ['To laugh','ನಗು','nagu','reír'],
        ['To cry','ಅಳು','alu','llorar'],
        ['To give','ಕೊಡು','kodu','dar'],
        ['To sit','ಕುಳಿತುಕೊ','kulituko','sentarse'],
        ['Sweet','ಸಿಹಿ','sihi','dulce'],
        ['Clean','ಸ್ವಚ್ಛ','swachchha','limpio'],
        ['Beautiful','ಸುಂದರ','sundara','hermoso'],
        ['Strong','ಬಲಶಾಲಿ','balashaali','fuerte'],
        ['Hunger','ಹಸಿವು','hasivu','hambre']
      ],
      [ // set 4
        ['To jump','ಜಿಗಿ','jigi','saltar'],
        ['To open','ತೆರೆ','tere','abrir'],
        ['To close','ಮುಚ್ಚು','muchchu','cerrar'],
        ['To buy','ಕೊಳ್ಳು','kollu','comprar'],
        ['To know','ತಿಳಿ','tili','saber'],
        ['Slow','ನಿಧಾನ','nidhaana','lento'],
        ['Darkness','ಕತ್ತಲೆ','kattale','oscuridad'],
        ['Light','ಬೆಳಕು','belaku','luz'],
        ['Heavy','ಭಾರ','bhaara','pesado'],
        ['Brave','ಧೈರ್ಯಶಾಲಿ','dhairyashaali','valiente']
      ]
    ]
  },

  teens: {
    easy: [
      [ // set 1
        ['Friendship','ಸ್ನೇಹ','sneha','amistad'],
        ['Exam','ಪರೀಕ್ಷೆ','pareekshe','examen'],
        ['Question','ಪ್ರಶ್ನೆ','prashne','pregunta'],
        ['Answer','ಉತ್ತರ','uttara','respuesta'],
        ['Library','ಗ್ರಂಥಾಲಯ','granthaalaya','biblioteca'],
        ['Science','ವಿಜ್ಞಾನ','vijnaana','ciencia'],
        ['Game','ಆಟ','aata','juego'],
        ['Money','ಹಣ','hana','dinero'],
        ['Time','ಸಮಯ','samaya','tiempo'],
        ['Country','ದೇಶ','desha','país']
      ],
      [ // set 2
        ['Language','ಭಾಷೆ','bhaashe','idioma'],
        ['History','ಇತಿಹಾಸ','itihaasa','historia'],
        ['Mathematics','ಗಣಿತ','ganita','matemáticas'],
        ['Holiday','ರಜೆ','raje','vacaciones'],
        ['Music','ಸಂಗೀತ','sangeeta','música'],
        ['City','ನಗರ','nagara','ciudad'],
        ['Health','ಆರೋಗ್ಯ','aarogya','salud'],
        ['Dream','ಕನಸು','kanasu','sueño'],
        ['Story','ಕಥೆ','kathe','cuento'],
        ['Colour','ಬಣ್ಣ','banna','color']
      ],
      [ // set 3
        ['Knowledge','ಜ್ಞಾನ','jnaana','conocimiento'],
        ['Class','ತರಗತಿ','taragati','clase'],
        ['Homework','ಮನೆಗೆಲಸ','manegelasa','tarea'],
        ['Sport','ಕ್ರೀಡೆ','kreede','deporte'],
        ['Courage','ಧೈರ್ಯ','dhairya','valor'],
        ['Truth','ಸತ್ಯ','satya','verdad'],
        ['Festival','ಹಬ್ಬ','habba','fiesta'],
        ['Weather','ಹವಾಮಾನ','havaamaana','clima'],
        ['Market','ಮಾರುಕಟ್ಟೆ','maarukatte','mercado'],
        ['Newspaper','ದಿನಪತ್ರಿಕೆ','dinapatrike','periódico']
      ],
      [ // set 4
        ['Practice','ಅಭ್ಯಾಸ','abhyaasa','práctica'],
        ['Picture','ಚಿತ್ರ','chitra','imagen'],
        ['Help','ಸಹಾಯ','sahaaya','ayuda'],
        ['Fear','ಭಯ','bhaya','miedo'],
        ['Anger','ಕೋಪ','kopa','enojo'],
        ['Journey','ಪ್ರಯಾಣ','prayaana','viaje'],
        ['Animal','ಪ್ರಾಣಿ','praani','animal'],
        ['Earth','ಭೂಮಿ','bhoomi','tierra'],
        ['River','ನದಿ','nadi','río'],
        ['Word','ಪದ','pada','palabra']
      ]
    ],
    medium: [
      [ // set 1
        ['Success','ಯಶಸ್ಸು','yashassu','éxito'],
        ['Failure','ಸೋಲು','solu','fracaso'],
        ['Effort','ಪ್ರಯತ್ನ','prayatna','esfuerzo'],
        ['Goal','ಗುರಿ','guri','meta'],
        ['Respect','ಗೌರವ','gaurava','respeto'],
        ['Freedom','ಸ್ವಾತಂತ್ರ್ಯ','swaatantrya','libertad'],
        ['Opinion','ಅಭಿಪ್ರಾಯ','abhipraaya','opinión'],
        ['Environment','ಪರಿಸರ','parisara','medio ambiente'],
        ['Experience','ಅನುಭವ','anubhava','experiencia'],
        ['Patience','ತಾಳ್ಮೆ','taalme','paciencia']
      ],
      [ // set 2
        ['Idea','ಕಲ್ಪನೆ','kalpane','idea'],
        ['Problem','ಸಮಸ್ಯೆ','samasye','problema'],
        ['Solution','ಪರಿಹಾರ','parihaara','solución'],
        ['Memory','ನೆನಪು','nenapu','recuerdo'],
        ['Duty','ಕರ್ತವ್ಯ','kartavya','deber'],
        ['Trust','ನಂಬಿಕೆ','nambike','confianza'],
        ['Victory','ಗೆಲುವು','geluvu','victoria'],
        ['Change','ಬದಲಾವಣೆ','badalaavane','cambio'],
        ['Society','ಸಮಾಜ','samaaja','sociedad'],
        ['Nature','ಪ್ರಕೃತಿ','prakruti','naturaleza']
      ],
      [ // set 3
        ['Discipline','ಶಿಸ್ತು','shistu','disciplina'],
        ['Kindness','ದಯೆ','daye','bondad'],
        ['Advice','ಸಲಹೆ','salahe','consejo'],
        ['Reason','ಕಾರಣ','kaarana','razón'],
        ['Result','ಫಲಿತಾಂಶ','phalitaamsha','resultado'],
        ['Danger','ಅಪಾಯ','apaaya','peligro'],
        ['Peace','ಶಾಂತಿ','shaanti','paz'],
        ['Hope','ಭರವಸೆ','bharavase','esperanza'],
        ['Choice','ಆಯ್ಕೆ','aayke','elección'],
        ['Talent','ಪ್ರತಿಭೆ','pratibhe','talento']
      ],
      [ // set 4
        ['Curiosity','ಕುತೂಹಲ','kutoohala','curiosidad'],
        ['Honesty','ಪ್ರಾಮಾಣಿಕತೆ','praamaanikate','honestidad'],
        ['Mistake','ತಪ್ಪು','tappu','error'],
        ['Invention','ಆವಿಷ್ಕಾರ','aavishkaara','invento'],
        ['Pride','ಹೆಮ್ಮೆ','hemme','orgullo'],
        ['Surprise','ಆಶ್ಚರ್ಯ','aashcharya','sorpresa'],
        ['Competition','ಸ್ಪರ್ಧೆ','spardhe','competencia'],
        ['Planet','ಗ್ರಹ','graha','planeta'],
        ['Energy','ಶಕ್ತಿ','shakti','energía'],
        ['Rule','ನಿಯಮ','niyama','regla']
      ]
    ],
    hard: [
      [ // set 1
        ['Imagination','ಕಲ್ಪನಾಶಕ್ತಿ','kalpanaashakti','imaginación'],
        ['Responsibility','ಜವಾಬ್ದಾರಿ','javaabdaari','responsabilidad'],
        ['Self-confidence','ಆತ್ಮವಿಶ್ವಾಸ','aatmavishwaasa','autoestima'],
        ['Equality','ಸಮಾನತೆ','samaanate','igualdad'],
        ['Tradition','ಸಂಪ್ರದಾಯ','sampradaaya','tradición'],
        ['Pollution','ಮಾಲಿನ್ಯ','maalinya','contaminación'],
        ['Culture','ಸಂಸ್ಕೃತಿ','samskruti','cultura'],
        ['Gratitude','ಕೃತಜ್ಞತೆ','krutajnate','gratitud'],
        ['Population','ಜನಸಂಖ್ಯೆ','janasankhye','población'],
        ['Justice','ನ್ಯಾಯ','nyaaya','justicia']
      ],
      [ // set 2
        ['Determination','ದೃಢನಿಶ್ಚಯ','drudhanishchaya','determinación'],
        ['Inspiration','ಸ್ಫೂರ್ತಿ','sphoorti','inspiración'],
        ['Self-reliance','ಸ್ವಾವಲಂಬನೆ','swaavalambane','independencia'],
        ['Wisdom','ವಿವೇಕ','viveka','sabiduría'],
        ['Sacrifice','ತ್ಯಾಗ','tyaaga','sacrificio'],
        ['Evidence','ಸಾಕ್ಷಿ','saakshi','prueba'],
        ['Universe','ವಿಶ್ವ','vishwa','universo'],
        ['Revolution','ಕ್ರಾಂತಿ','kraanti','revolución'],
        ['Literature','ಸಾಹಿತ್ಯ','saahitya','literatura'],
        ['Ambition','ಮಹತ್ವಾಕಾಂಕ್ಷೆ','mahatvaakaankshe','ambición']
      ],
      [ // set 3
        ['Opportunity','ಅವಕಾಶ','avakaasha','oportunidad'],
        ['Achievement','ಸಾಧನೆ','saadhane','logro'],
        ['Attention','ಗಮನ','gamana','atención'],
        ['Information','ಮಾಹಿತಿ','maahiti','información'],
        ['Technology','ತಂತ್ರಜ್ಞಾನ','tantrajnaana','tecnología'],
        ['Philosophy','ತತ್ತ್ವಶಾಸ್ತ್ರ','tattvashaastra','filosofía'],
        ['Agriculture','ಕೃಷಿ','krushi','agricultura'],
        ['Celebration','ಆಚರಣೆ','aacharane','celebración'],
        ['Behaviour','ನಡವಳಿಕೆ','nadavalike','comportamiento'],
        ['Unity','ಏಕತೆ','ekate','unidad']
      ],
      [ // set 4
        ['Emotion','ಭಾವನೆ','bhaavane','emoción'],
        ['Creativity','ಸೃಜನಶೀಲತೆ','srujanasheelate','creatividad'],
        ['Loneliness','ಒಂಟಿತನ','ontitana','soledad'],
        ['Generosity','ಉದಾರತೆ','udaarate','generosidad'],
        ['Experiment','ಪ್ರಯೋಗ','prayoga','experimento'],
        ['Ancestor','ಪೂರ್ವಜ','poorvaja','antepasado'],
        ['Destiny','ವಿಧಿ','vidhi','destino'],
        ['Humility','ವಿನಯ','vinaya','humildad'],
        ['Electricity','ವಿದ್ಯುತ್','vidyut','electricidad'],
        ['Autobiography','ಆತ್ಮಕಥೆ','aatmakathe','autobiografía']
      ]
    ]
  },

  pros: {
    easy: [
      [ // set 1
        ['Office','ಕಚೇರಿ','kacheri','oficina'],
        ['Salary','ಸಂಬಳ','sambala','salario'],
        ['Meeting','ಸಭೆ','sabhe','reunión'],
        ['Customer','ಗ್ರಾಹಕ','graahaka','cliente'],
        ['Company','ಕಂಪನಿ','kampani','empresa'],
        ['Work','ಕೆಲಸ','kelasa','trabajo'],
        ['Bank','ಬ್ಯಾಂಕ್','byaank','banco'],
        ['Price','ಬೆಲೆ','bele','precio'],
        ['Owner','ಮಾಲೀಕ','maaleeka','dueño'],
        ['Letter','ಪತ್ರ','patra','carta']
      ],
      [ // set 2
        ['Business','ವ್ಯಾಪಾರ','vyaapaara','negocio'],
        ['Profit','ಲಾಭ','laabha','ganancia'],
        ['Loss','ನಷ್ಟ','nashta','pérdida'],
        ['Tax','ತೆರಿಗೆ','terige','impuesto'],
        ['Loan','ಸಾಲ','saala','préstamo'],
        ['Employee','ನೌಕರ','naukara','empleado'],
        ['Contract','ಒಪ್ಪಂದ','oppanda','contrato'],
        ['Receipt','ರಶೀದಿ','rasheedi','recibo'],
        ['Signature','ಸಹಿ','sahi','firma'],
        ['Department','ಇಲಾಖೆ','ilaakhe','departamento']
      ],
      [ // set 3
        ['Plan','ಯೋಜನೆ','yojane','plan'],
        ['Report','ವರದಿ','varadi','informe'],
        ['Training','ತರಬೇತಿ','tarabeti','formación'],
        ['Team','ತಂಡ','tanda','equipo'],
        ['Leader','ನಾಯಕ','naayaka','líder'],
        ['Interview','ಸಂದರ್ಶನ','sandarshana','entrevista'],
        ['Address','ವಿಳಾಸ','vilaasa','dirección'],
        ['Discount','ರಿಯಾಯಿತಿ','riyaayiti','descuento'],
        ['Savings','ಉಳಿತಾಯ','ulitaaya','ahorros'],
        ['Rent','ಬಾಡಿಗೆ','baadige','alquiler']
      ],
      [ // set 4
        ['Deadline','ಗಡುವು','gaduvu','fecha límite'],
        ['Expense','ಖರ್ಚು','kharchu','gasto'],
        ['Income','ಆದಾಯ','aadaaya','ingreso'],
        ['Factory','ಕಾರ್ಖಾನೆ','kaarkhaane','fábrica'],
        ['Product','ಉತ್ಪನ್ನ','utpanna','producto'],
        ['Partner','ಪಾಲುದಾರ','paaludaara','socio'],
        ['Quality','ಗುಣಮಟ್ಟ','gunamatta','calidad'],
        ['Promotion','ಬಡ್ತಿ','badti','ascenso'],
        ['Permission','ಅನುಮತಿ','anumati','permiso'],
        ['Notice','ಸೂಚನೆ','soochane','aviso']
      ]
    ],
    medium: [
      [ // set 1
        ['Agreement','ಸಮ್ಮತಿ','sammati','acuerdo'],
        ['Investment','ಹೂಡಿಕೆ','hoodike','inversión'],
        ['Economy','ಆರ್ಥಿಕತೆ','aarthikate','economía'],
        ['Industry','ಉದ್ಯಮ','udyama','industria'],
        ['Budget','ಆಯವ್ಯಯ','aayavyaya','presupuesto'],
        ['Policy','ನೀತಿ','neeti','política'],
        ['Growth','ಬೆಳವಣಿಗೆ','belavanige','crecimiento'],
        ['Demand','ಬೇಡಿಕೆ','bedike','demanda'],
        ['Supply','ಪೂರೈಕೆ','pooraike','suministro'],
        ['Management','ನಿರ್ವಹಣೆ','nirvahane','gestión']
      ],
      [ // set 2
        ['Development','ಅಭಿವೃದ್ಧಿ','abhivruddhi','desarrollo'],
        ['Research','ಸಂಶೋಧನೆ','samshodhane','investigación'],
        ['Advertisement','ಜಾಹೀರಾತು','jaaheeraatu','anuncio'],
        ['Production','ಉತ್ಪಾದನೆ','utpaadane','producción'],
        ['Trade','ವಹಿವಾಟು','vahivaatu','comercio'],
        ['Capital','ಬಂಡವಾಳ','bandavaala','capital'],
        ['Debt','ಋಣ','runa','deuda'],
        ['Employment','ಉದ್ಯೋಗ','udyoga','empleo'],
        ['Insurance','ವಿಮೆ','vime','seguro'],
        ['Strategy','ತಂತ್ರ','tantra','estrategia']
      ],
      [ // set 3
        ['Negotiation','ಮಾತುಕತೆ','maatukate','negociación'],
        ['Efficiency','ದಕ್ಷತೆ','dakshate','eficiencia'],
        ['Authority','ಅಧಿಕಾರ','adhikaara','autoridad'],
        ['Committee','ಸಮಿತಿ','samiti','comité'],
        ['Evaluation','ಮೌಲ್ಯಮಾಪನ','maulyamaapana','evaluación'],
        ['Transport','ಸಾರಿಗೆ','saarige','transporte'],
        ['Accounts','ಲೆಕ್ಕ','lekka','cuentas'],
        ['Proposal','ಪ್ರಸ್ತಾವನೆ','prastaavane','propuesta'],
        ['Announcement','ಘೋಷಣೆ','ghoshane','comunicado'],
        ['Network','ಜಾಲ','jaala','red']
      ],
      [ // set 4
        ['Expert','ತಜ್ಞ','tajna','experto'],
        ['Challenge','ಸವಾಲು','savaalu','desafío'],
        ['Progress','ಪ್ರಗತಿ','pragati','progreso'],
        ['Resource','ಸಂಪನ್ಮೂಲ','sampanmoola','recurso'],
        ['Target','ಲಕ್ಷ್ಯ','lakshya','objetivo'],
        ['Purpose','ಉದ್ದೇಶ','uddesha','propósito'],
        ['Service','ಸೇವೆ','seve','servicio'],
        ['Security','ಭದ್ರತೆ','bhadrate','seguridad'],
        ['Value','ಮೌಲ್ಯ','maulya','valor'],
        ['Statement','ಹೇಳಿಕೆ','helike','declaración']
      ]
    ],
    hard: [
      [ // set 1
        ['Transparency','ಪಾರದರ್ಶಕತೆ','paaradarshakate','transparencia'],
        ['Accountability','ಹೊಣೆಗಾರಿಕೆ','honegaarike','rendición de cuentas'],
        ['Sustainability','ಸುಸ್ಥಿರತೆ','susthirate','sostenibilidad'],
        ['Inflation','ಹಣದುಬ್ಬರ','hanadubbara','inflación'],
        ['Innovation','ನಾವೀನ್ಯತೆ','naaveenyate','innovación'],
        ['Corruption','ಭ್ರಷ್ಟಾಚಾರ','bhrashtaachaara','corrupción'],
        ['Infrastructure','ಮೂಲಸೌಕರ್ಯ','moolasaukarya','infraestructura'],
        ['Legislation','ಶಾಸನ','shaasana','legislación'],
        ['Compensation','ಪರಿಹಾರಧನ','parihaaradhana','compensación'],
        ['Merger','ವಿಲೀನ','vileena','fusión']
      ],
      [ // set 2
        ['Bankruptcy','ದಿವಾಳಿತನ','divaalitana','bancarrota'],
        ['Recession','ಆರ್ಥಿಕ ಹಿಂಜರಿತ','aarthika hinjarita','recesión'],
        ['Subsidy','ಸಹಾಯಧನ','sahaayadhana','subsidio'],
        ['Audit','ಲೆಕ್ಕಪರಿಶೋಧನೆ','lekkaparishodhane','auditoría'],
        ['Revenue','ವರಮಾನ','varamaana','ingresos'],
        ['Asset','ಆಸ್ತಿ','aasti','activo'],
        ['Obligation','ಬಾಧ್ಯತೆ','baadhyate','obligación'],
        ['Consensus','ಒಮ್ಮತ','ommata','consenso'],
        ['Diplomacy','ರಾಜತಾಂತ್ರಿಕತೆ','raajataantrikate','diplomacia'],
        ['Jurisdiction','ಅಧಿಕಾರವ್ಯಾಪ್ತಿ','adhikaaravyaapti','jurisdicción']
      ],
      [ // set 3
        ['Entrepreneur','ಉದ್ಯಮಿ','udyami','emprendedor'],
        ['Feasibility','ಕಾರ್ಯಸಾಧ್ಯತೆ','kaaryasaadhyate','viabilidad'],
        ['Regulation','ನಿಯಂತ್ರಣ','niyantrana','regulación'],
        ['Arbitration','ಮಧ್ಯಸ್ಥಿಕೆ','madhyasthike','arbitraje'],
        ['Depreciation','ಸವಕಳಿ','savakali','depreciación'],
        ['Procurement','ಖರೀದಿ','khareedi','adquisición'],
        ['Prosperity','ಸಮೃದ್ಧಿ','samruddhi','prosperidad'],
        ['Hierarchy','ಶ್ರೇಣಿ','shreni','jerarquía'],
        ['Incentive','ಪ್ರೋತ್ಸಾಹಧನ','protsaahadhana','incentivo'],
        ['Integrity','ಸಮಗ್ರತೆ','samagrate','integridad']
      ],
      [ // set 4
        ['Globalization','ಜಾಗತೀಕರಣ','jaagateekarana','globalización'],
        ['Privatization','ಖಾಸಗೀಕರಣ','khaasageekarana','privatización'],
        ['Monopoly','ಏಕಸ್ವಾಮ್ಯ','ekaswaamya','monopolio'],
        ['Constitution','ಸಂವಿಧಾನ','samvidhaana','constitución'],
        ['Census','ಜನಗಣತಿ','janaganati','censo'],
        ['Bureaucracy','ಅಧಿಕಾರಶಾಹಿ','adhikaarashaahi','burocracia'],
        ['Deficit','ಕೊರತೆ','korate','déficit'],
        ['Copyright','ಹಕ್ಕುಸ್ವಾಮ್ಯ','hakkuswaamya','derechos de autor'],
        ['Delegation','ನಿಯೋಗ','niyoga','delegación'],
        ['Reputation','ಖ್ಯಾತಿ','khyaati','reputación']
      ]
    ]
  }
};

// ===== 3. PICTURE QUESTIONS =====
// Each round adds 2 picture questions for the chosen level.
// Pictures are tiny pixel drawings: each letter is one coloured square ("." = empty).
const PIXEL_COLORS = {
  y:'#ffd400', o:'#ff8c1a', r:'#ff4d4d', g:'#3ddc5a', d:'#1f8a3a', b:'#9a6234',
  B:'#3a7bff', c:'#3ad7ff', w:'#ffffff', k:'#111111', G:'#9a9a9a', D:'#5a5a5a', p:'#c8734a', P:'#8a4a2a'
};

// [English, Kannada, how Kannada sounds, Spanish, pixel drawing]
const PICTURES = {
  easy: [
    ['Sun','ಸೂರ್ಯ','soorya','sol',[
      '....y..y....','.y........y.','....yyyy....','...yyyyyy...','y.yyyyyyyy.y','..yyyyyyyy..',
      '..yyyyyyyy..','y.yyyyyyyy.y','...yyyyyy...','....yyyy....','.y........y.','....y..y....']],
    ['Tree','ಮರ','mara','árbol',[
      '....dddd....','...dggggd...','..dggggggd..','.dggggggggd.','.dggggggggd.','..dggggggd..',
      '...dggggd...','.....bb.....','.....bb.....','.....bb.....','....bbbb....','............']],
    ['House','ಮನೆ','mane','casa',[
      '.....rr.....','....rrrr....','...rrrrrr...','..rrrrrrrr..','.rrrrrrrrrr.','..wwwwwwww..',
      '..wBBwwBBw..','..wBBwwBBw..','..wwwbbwww..','..wwwbbwww..','..wwwbbwww..','gggggggggggg']],
    ['Fish','ಮೀನು','meenu','pez',[
      '............','............','....cccc....','..ccccccc..c','.cwkcccccccc','ccccccccc.cc',
      '.cccccccc..c','..ccccccc...','....cccc....','............','............','............']],
    ['Apple','ಸೇಬು','sebu','manzana',[
      '.....b......','.....bdd....','....b.dd....','..rrrrrrr...','.rrwrrrrrr..','.rwrrrrrrr..',
      '.rrrrrrrrr..','.rrrrrrrrr..','..rrrrrrr...','..rrrrrrr...','...rr.rr....','............']],
    ['Moon','ಚಂದ್ರ','chandra','luna',[
      '....yyyy....','..yyyy......','.yyyy.......','.yyy........','yyyy........','yyyy........',
      'yyyy........','yyyy........','.yyy........','.yyyy.......','..yyyy......','....yyyy....']]
  ],
  medium: [
    ['Cave','ಗುಹೆ','guhe','cueva',[
      '............','............','....DDDD....','..DDGGGGDD..','.DGGGGGGGGD.','.DGGGkkGGGD.',
      'DGGGkkkkGGGD','DGGkkkkkkGGD','DGGkkkkkkGGD','DGkkkkkkkkGD','DGkkkkkkkkGD','gggggggggggg']],
    ['Clay','ಜೇಡಿಮಣ್ಣು','jedimannu','arcilla',[
      '............','...pppppp...','....pppp....','...pppppp...','..pppppppp..','.ppwppppppp.',
      '.pwpppppppp.','.pppppppppp.','..pppppppp..','...pppppp...','....PPPP....','...PPPPPP...']],
    ['Backyard','ಹಿತ್ತಲು','hittalu','patio trasero',[
      '............','.........dd.','........dggd','........dggd','.........bb.','w.w.w.w..bb.',
      'wwwwwwwwwbbw','w.w.w.w.wbbw','wwwwwwwwwbbw','w.w.w.w.w..w','gggggggggggg','dgdgdgdgdgdg']],
    ['Rain','ಮಳೆ','male','lluvia',[
      '............','...wwww.....','..wwwwwww...','.wwwwwwwwww.','wwwwwwwwwwww','.wwwwwwwwww.',
      '............','.B...B...B..','B...B...B...','...B...B...B','..B...B...B.','............']],
    ['Mountain','ಬೆಟ್ಟ','betta','montaña',[
      '............','.....ww.....','....wwww....','....GwwG....','...GGGGGG...','..GGGGDGGG..',
      '..GGGDDGGG..','.GGGDDDDGGG.','.GGDDDDDDGG.','GGDDDDDDDDGG','GDDDDDDDDDDG','gggggggggggg']],
    ['Bridge','ಸೇತುವೆ','setuve','puente',[
      '............','............','............','bbbbbbbbbbbb','b..b..b..b.b','bbbbbbbbbbbb',
      'b..........b','b...BBBB...b','b.BBBBBBBB.b','bBBBBBBBBBBb','BBBBBBBBBBBB','BBBBBBBBBBBB']]
  ],
  hard: [
    ['Atmosphere','ವಾತಾವರಣ','vaataavarana','atmósfera',[
      '...cccccc...','.cc......cc.','c...BBBB...c','c..BggBBB..c','c.BBggBBBB.c','c.BBBBBggB.c',
      'c.BBBBggBB.c','c.BgBBBBBB.c','c..BggBBB..c','c...BBBB...c','.cc......cc.','...cccccc...']],
    ['Court','ನ್ಯಾಯಾಲಯ','nyaayaalaya','tribunal',[
      '.....ww.....','...wwwwww...','.wwwwwwwwww.','wwwwwwwwwwww','.w..w..w..w.','.w..w..w..w.',
      '.w..w..w..w.','.w..w..w..w.','.w..w..w..w.','wwwwwwwwwwww','GGGGGGGGGGGG','............']],
    ['Awake','ಎಚ್ಚರ','echchara','despierto',[
      '............','.w..w..w..w.','....wwww....','..wwwwwwww..','.wwwccccwww.','wwwcckkccwww',
      'wwwcckkccwww','.wwwccccwww.','..wwwwwwww..','....wwww....','............','............']],
    ['Volcano','ಜ್ವಾಲಾಮುಖಿ','jvaalaamukhi','volcán',[
      '....r..o....','...o.rr.....','.....rr.....','....brrb....','....brrb....','...bbrbbb...',
      '...bbbbbb...','..bbbbbbbb..','..bbbbbbbb..','.bbbbbbbbbb.','bbbbbbbbbbbb','gggggggggggg']],
    ['Lighthouse','ದೀಪಸ್ತಂಭ','deepastambha','faro',[
      '....y..y....','.....yy.....','....rrrr....','....wwww....','....rrrr....','....wwww....',
      '...rrrrrr...','...wwwwww...','...rrrrrr...','..wwwwwwww..','BBBBBBBBBBBB','BBBBBBBBBBBB']],
    ['Compass','ದಿಕ್ಸೂಚಿ','diksoochi','brújula',[
      '....GGGG....','..GGwwwwGG..','.GwwwrrwwwG.','.GwwwrrwwwG.','GwwwwrrwwwwG','GwwwwkkwwwwG',
      'GwwwwBBwwwwG','GwwwwBBwwwwG','.GwwwBBwwwG.','.GwwwwwwwwG.','..GGwwwwGG..','....GGGG....']]
  ]
};
