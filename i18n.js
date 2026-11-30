// Ojakh: English, Armenian and Russian. English lives in the HTML; this file swaps the text for the chosen language.
(()=>{
const LANGS=['en','hy','ru'],NAMES={en:['English','EN'],hy:['Հայերեն','ՀԱՅ'],ru:['Русский','РУ']};
let lang='en';try{const s=localStorage.getItem('ojakh-lang');if(LANGS.includes(s))lang=s}catch(e){}
const i=LANGS.indexOf(lang)-1;
// key: [Armenian, Russian]
const D={
'Home':['Գլխավոր','Главная'],'Menu':['Մենյու','Меню'],'Story':['Պատմություն','История'],'Book':['Ամրագրել','Бронь'],
'Open now, until 23:00':['Բաց է մինչև 23:00','Открыто до 23:00'],'Closed now, opens at 12:00':['Փակ է, բացվում է 12:00-ին','Закрыто, откроемся в 12:00'],
'Dinner by the fire, in the middle of Yerevan.':['Ընթրիք կրակի մոտ՝ Երևանի սրտում։','Ужин у огня в самом центре Еревана.'],
'Ojakh means hearth. Ours is a clay tonir, and nearly every dish on the menu passes through it.':['Օջախը տան կրակն է։ Մերը կավե թոնիրն է, և մենյուի գրեթե ամեն ուտեստ անցնում է դրա միջով։','Оджах значит «очаг». Наш очаг — глиняный тонир, и почти каждое блюдо в меню проходит через него.'],
'Book a table':['Ամրագրել սեղան','Забронировать стол'],'See the menu':['Տեսնել մենյուն','Смотреть меню'],
'The tonir, right now':['Թոնիրը հիմա','Тонир прямо сейчас'],'Next lavash out in':['Հաջորդ լավաշը՝','Следующий лаваш через'],'Tonight':['Այս երեկո','Сегодня вечером'],
'tables free at 20:00, of':['ազատ սեղան ժամը 20:00-ին, ընդամենը՝','свободно столов в 20:00, из'],
'from the tonir':['թոնրից','из тонира'],'for two':['երկուսի համար','на двоих'],'baked whole':['ամբողջական թխած','запечён целиком'],'with garlic matsun':['սխտորով մածունով','с чесночным мацуном'],
'twelve herbs':['տասներկու կանաչի','двенадцать трав'],'warm from 16:00':['տաք՝ 16:00-ից','тёплая с 16:00'],'from a clay jug':['կավե կժից','из глиняного кувшина'],
'Khorovats':['Խորոված','Хоровац'],'Ghapama':['Ղափամա','Хапама'],'Sevan ishkhan':['Սևանի իշխան','Севанский ишхан'],'Tolma':['Տոլմա','Толма'],'Zhingyalov hats':['Ժենգյալով հաց','Женгялов хац'],'Gata':['Գաթա','Гата'],'Areni':['Արենի','Арени'],
'Step 1 of 4: The dough':['Քայլ 1՝ 4-ից. խմորը','Шаг 1 из 4: тесто'],'Step 2 of 4: The fire':['Քայլ 2՝ 4-ից. կրակը','Шаг 2 из 4: огонь'],'Step 3 of 4: The table':['Քայլ 3՝ 4-ից. սեղանը','Шаг 3 из 4: стол'],'Step 4 of 4: The glass':['Քայլ 4՝ 4-ից. գավաթը','Шаг 4 из 4: бокал'],
'Stretched by hand until you can read through it.':['Ձեռքով բացված այնքան բարակ, որ միջով կարելի է կարդալ։','Растянуто руками так тонко, что сквозь него можно читать.'],
'Flour, water, salt. Each sheet is pulled thin over a cushion and is ready for the fire in under a minute.':['Ալյուր, ջուր, աղ։ Ամեն թերթը բարակ ձգվում է բարձիկի վրա և մեկ րոպեից էլ շուտ պատրաստ է կրակին։','Мука, вода, соль. Каждый лист тонко растягивают на подушке, и меньше чем через минуту он готов к огню.'],
'Pressed onto the oven wall at four hundred degrees.':['Փակցվում է թոնրի պատին՝ չորս հարյուր աստիճանում։','Прижат к стенке печи при четырёхстах градусах.'],
'Forty seconds on the clay and it peels off blistered. Meat and fish go in on skewers after the bread.':['Քառասուն վայրկյան կավի վրա, և լավաշը պոկվում է՝ պղպջակներով։ Հացից հետո շամփուրներով իջնում են միսն ու ձուկը։','Сорок секунд на глине — и он отходит от стенки, весь в пузырях. После хлеба в тонир на шампурах идут мясо и рыба.'],
'Everything lands in the middle.':['Ամեն ինչ դրվում է սեղանի մեջտեղում։','Всё ставят в центр стола.'],
'Nobody orders for one here. Khorovats, tolma, herbs and cheese arrive together and get passed around.':['Այստեղ ոչ ոք միայն իր համար չի պատվիրում։ Խորովածը, տոլման, կանաչին ու պանիրը գալիս են միասին և անցնում ձեռքից ձեռք։','Здесь никто не заказывает только для себя. Хоровац, толму, зелень и сыр приносят вместе и передают по кругу.'],
'Areni, poured from clay.':['Արենի՝ կավե կժից։','Арени из глиняного кувшина.'],
'Red wine from Vayots Dzor, kept in a clay jug the way it has been for six thousand years.':['Կարմիր գինի Վայոց ձորից՝ պահված կավե կարասում, ինչպես արվում է արդեն վեց հազար տարի։','Красное вино из Вайоц Дзора, которое хранят в глиняном кувшине, как и шесть тысяч лет назад.'],
'Eight dishes in orbit':['Ութ ուտեստ՝ շրջանով','Восемь блюд по кругу'],'Spin the menu.':['Պտտեք մենյուն։','Покрутите меню.'],
'Drag to turn it, or use the arrow keys. Tap a dish to open it.':['Քաշեք՝ պտտելու համար, կամ օգտվեք սլաքներից։ Հպեք ուտեստին՝ բացելու համար։','Потяните, чтобы повернуть, или используйте стрелки. Нажмите на блюдо, чтобы открыть его.'],
'See the whole menu':['Ամբողջ մենյուն','Всё меню'],'Find us':['Որտեղ ենք','Как нас найти'],'Come hungry.':['Եկեք քաղցած։','Приходите голодными.'],
'14 Abovyan Street, Kentron. Five minutes on foot from Republic Square. Forty seats by the fire, twenty under the apricot tree.':['Աբովյան 14, Կենտրոն։ Հինգ րոպե ոտքով Հանրապետության հրապարակից։ Քառասուն տեղ կրակի մոտ, քսանը՝ ծիրանենու տակ։','Улица Абовяна, 14, Кентрон. Пять минут пешком от площади Республики. Сорок мест у огня и двадцать под абрикосовым деревом.'],
'Call':['Զանգել','Позвонить'],'Directions':['Երթուղի','Маршрут'],'14 Abovyan Street':['Աբովյան 14','ул. Абовяна, 14'],'Message us':['Գրեք մեզ','Напишите нам'],'Get directions':['Ցույց տալ ճանապարհը','Проложить маршрут'],
'The dining room':['Սրահը','Зал'],'Hours':['Ժամեր','Часы работы'],'Lunch':['Ճաշ','Обед'],'Dinner':['Ընթրիք','Ужин'],'Bakery':['Հացատուն','Пекарня'],
'12:00 to 16:00':['12:00–16:00','12:00–16:00'],'18:00 to 23:00':['18:00–23:00','18:00–23:00'],'from 11:30':['11:30-ից','с 11:30'],
'Long table, seats 14':['Երկար սեղան՝ 14 հոգու համար','Длинный стол на 14 человек'],'Kentron, Yerevan':['Կենտրոն, Երևան','Кентрон, Ереван'],
'Lunch 12:00 to 16:00':['Ճաշ՝ 12:00–16:00','Обед 12:00–16:00'],'Dinner 18:00 to 23:00':['Ընթրիք՝ 18:00–23:00','Ужин 18:00–23:00'],'Open every day':['Բաց ենք ամեն օր','Работаем каждый день'],'Talk to us':['Կապ մեզ հետ','Связаться с нами'],
'Ojakh is a made-up restaurant, designed and built as a portfolio piece. The phone number is not real.':['Օջախը հորինված ռեստորան է՝ նախագծված և ստեղծված որպես պորտֆոլիոյի աշխատանք։ Հեռախոսահամարն իրական չէ։','«Оджах» — вымышленный ресторан, придуманный и сделанный как работа для портфолио. Номер телефона ненастоящий.'],
'Site by':['Կայքը՝','Сайт сделан:'],'Map':['Քարտեզ','Карта'],'Close':['Փակել','Закрыть'],
'Main':['Գլխավոր մենյու','Основное меню'],'Tonight from the tonir':['Այս երեկո թոնրից','Сегодня из тонира'],'How dinner is made':['Ինչպես է պատրաստվում ընթրիքը','Как готовится ужин'],
'Dishes, drag or use arrow keys to turn':['Ուտեստներ. քաշեք կամ օգտվեք սլաքներից՝ պտտելու համար','Блюда: потяните или используйте стрелки, чтобы повернуть'],
'The dining room with black tuff walls and a long walnut table':['Սրահը՝ սև տուֆե պատերով և ընկուզենու երկար սեղանով','Зал со стенами из чёрного туфа и длинным ореховым столом'],'A shared dinner seen from above':['Ընդհանուր ընթրիք՝ վերևից','Общий ужин, вид сверху'],
'Quick actions':['Արագ գործողություններ','Быстрые действия'],'Dish':['Ուտեստ','Блюдо'],
'Ojakh, Armenian food from the tonir':['Օջախ. հայկական խոհանոց թոնրից','Оджах: армянская кухня из тонира'],'Ojakh, a modern Armenian restaurant in Yerevan built around a tonir oven.':['Օջախ՝ ժամանակակից հայկական ռեստորան Երևանում՝ թոնրի շուրջ կառուցված։','Оджах — современный армянский ресторан в Ереване, построенный вокруг тонира.'],
'Prices in Armenian dram':['Գները՝ հայկական դրամով','Цены в армянских драмах'],'The menu':['Մենյու','Меню'],
'Fifteen dishes, most of them cooked in or over the tonir. Spin the ring, or jump to a section.':['Տասնհինգ ուտեստ, որոնց մեծ մասը պատրաստվում է թոնրում կամ թոնրի վրա։ Պտտեք շրջանը կամ անցեք բաժիններից մեկին։','Пятнадцать блюд, и большинство готовят в тонире или над ним. Покрутите круг или перейдите к разделу.'],
'Everything':['Բոլորը','Всё'],'Vegetarian':['Բուսակերական','Вегетарианское'],'From the tonir':['Թոնրից','Из тонира'],'Cold table':['Սառը սեղան','Холодные закуски'],'Sweet':['Քաղցր','Сладкое'],'To drink':['Ըմպելիքներ','Напитки'],
'Lamb and pork over apricot wood, blistered tomato and pepper, served on lavash.':['Գառան և խոզի միս՝ ծիրանենու փայտի վրա, խորոված լոլիկ և պղպեղ, մատուցվում է լավաշի վրա։','Баранина и свинина на абрикосовых дровах, печёные помидоры и перец, подаётся на лаваше.'],
'Whole trout baked in the tonir with tarragon butter and lemon.':['Ամբողջական իշխան՝ թխված թոնրում, թարխունով կարագով և կիտրոնով։','Форель целиком, запечённая в тонире, с маслом с тархуном и лимоном.'],
'Thin flatbread folded over a dozen chopped herbs.':['Բարակ հաց՝ մեջը տասնյակ տեսակի մանրած կանաչի։','Тонкая лепёшка с начинкой из дюжины рубленых трав.'],
'Lavash, cheese and herbs':['Լավաշ, պանիր և կանաչի','Лаваш, сыр и зелень'],'Lavash from this morning, chanakh cheese, basil, tarragon, radish.':['Այս առավոտվա լավաշ, չանախ պանիր, ռեհան, թարխուն, բողկ։','Утренний лаваш, сыр чанах, базилик, тархун, редис.'],
'Whole pumpkin baked with rice, dried apricots, walnuts and honey. For two.':['Ամբողջական դդում՝ թխված բրնձով, ծիրանի չրով, ընկույզով և մեղրով։ Երկուսի համար։','Целая тыква, запечённая с рисом, курагой, грецкими орехами и мёдом. На двоих.'],
'Tonir chicken':['Հավ թոնրում','Курица из тонира'],'Half a chicken marinated in matsun and sumac.':['Կես հավ՝ մարինացված մածունով և սումախով։','Половина курицы, маринованная в мацуне с сумахом.'],
'Grape leaves rolled around beef, rice and herbs, with garlic matsun.':['Խաղողի տերևներ՝ տավարի մսով, բրնձով և կանաչիով, սխտորով մածունի հետ։','Виноградные листья с говядиной, рисом и зеленью, с чесночным мацуном.'],
'Garden salad':['Այգու աղցան','Садовый салат'],'Tomato, cucumber, purslane, white cheese, walnuts, pomegranate.':['Լոլիկ, վարունգ, դանդուռ, սպիտակ պանիր, ընկույզ, նուռ։','Помидоры, огурцы, портулак, белый сыр, грецкие орехи, гранат.'],
'Smoked aubergine':['Ծխահամ սմբուկ','Копчёный баклажан'],'Charred in the embers, with walnut and garlic.':['Խորոված կրակի մեջ, ընկույզով և սխտորով։','Запечён в углях, с грецким орехом и чесноком.'],
'Basturma and sujukh':['Բաստուրմա և սուջուխ','Бастурма и суджух'],'Air-dried beef and spiced sausage, sliced thin.':['Չորացրած տավարի միս և համեմունքներով երշիկ՝ բարակ կտրատած։','Вяленая говядина и пряная колбаса, нарезанные тонко.'],
'Round butter pastry, baked each afternoon. Served warm.':['Կարագով կլոր թխվածք, թխվում է ամեն օր կեսօրից հետո։ Մատուցվում է տաք։','Круглая сдобная выпечка, которую пекут каждый день после полудня. Подаётся тёплой.'],
'Apricots in honey':['Ծիրան մեղրով','Абрикосы в мёду'],'Dried Ararat valley apricots, walnuts, matsun cream.':['Արարատյան դաշտի ծիրանի չիր, ընկույզ, մածունի կրեմ։','Курага из Араратской долины, грецкие орехи, крем из мацуна.'],
'Areni, by the glass':['Արենի՝ բաժակով','Арени, бокал'],'Red wine from Vayots Dzor, poured from a clay jug.':['Կարմիր գինի Վայոց ձորից՝ լցված կավե կժից։','Красное вино из Вайоц Дзора, налитое из глиняного кувшина.'],
'Armenian coffee':['Հայկական սուրճ','Армянский кофе'],'Brewed in a jazzve over the embers.':['Եփվում է ջազվեով՝ կրակի վրա։','Сварен в джезве на углях.'],
'Tarragon lemonade':['Թարխունի լիմոնադ','Лимонад с тархуном'],'Made here, not too sweet.':['Պատրաստում ենք տեղում, ոչ շատ քաղցր։','Делаем сами, не слишком сладкий.'],
'Filter the menu':['Զտել մենյուն','Фильтр меню'],'Menu sections':['Մենյուի բաժիններ','Разделы меню'],'Menu, Ojakh':['Մենյու, Օջախ','Меню, Оджах'],
'Our story':['Մեր պատմությունը','Наша история'],'A restaurant built around a fire.':['Ռեստորան՝ կառուցված կրակի շուրջ։','Ресторан, построенный вокруг огня.'],
'In an Armenian house, the ojakh is the hearth the family gathers around.':['Հայկական տանը օջախն այն կրակն է, որի շուրջ հավաքվում է ընտանիքը։','В армянском доме оджах — это очаг, вокруг которого собирается семья.'],
'The tonir came first. It was built before the walls were finished, lined with clay from Aragatsotn, and lit for three days before anything was baked in it.':['Առաջինը թոնիրն էր։ Այն կառուցվեց, երբ պատերը դեռ ավարտված չէին, ծեփվեց Արագածոտնի կավով և երեք օր վառվեց, մինչև մեջը որևէ բան թխեցին։','Сначала появился тонир. Его сложили раньше, чем закончили стены, обмазали глиной из Арагацотна и три дня топили, прежде чем что-то в нём испечь.'],
'The kitchen cooks the food we grew up with and changes as little as it can: lavash pressed onto the oven wall by hand, meat over apricot wood, herbs from the market each morning.':['Խոհանոցը պատրաստում է այն ուտեստները, որոնցով մենք մեծացել ենք, և փոխում է հնարավորինս քիչ բան՝ ձեռքով թոնրի պատին փակցված լավաշ, միս ծիրանենու փայտի վրա, ամեն առավոտ շուկայից բերված կանաչի։','Кухня готовит еду, на которой мы выросли, и меняет в ней как можно меньше: лаваш, прижатый к стенке печи руками, мясо на абрикосовых дровах, зелень с рынка каждое утро.'],
'What is modern here is the room, the pace and the plates. The recipes are older than all of us.':['Այստեղ ժամանակակից են սրահը, ռիթմը և ափսեները։ Բաղադրատոմսերը մեզ բոլորից մեծ են։','Современное здесь — зал, ритм и посуда. Рецепты старше нас всех.'],
'Lavash, by hand':['Լավաշ՝ ձեռքով','Лаваш, руками'],'in the tonir at dinner':['թոնրում՝ ընթրիքի ժամին','в тонире во время ужина'],'seats inside and out':['տեղ՝ ներսում և դրսում','мест внутри и во дворе'],'for a sheet of lavash':['մեկ թերթ լավաշի համար','на один лист лаваша'],
'Inside and out':['Ներսում և դրսում','Внутри и снаружи'],'Black tuff from Artik inside, the pink tuff Yerevan is known for in the courtyard.':['Ներսում՝ Արթիկի սև տուֆ, բակում՝ վարդագույն տուֆ, որով հայտնի է Երևանը։','Внутри — чёрный туф из Артика, во дворе — розовый туф, которым славится Ереван.'],
'The courtyard':['Բակը','Двор'],'Kentron, Yerevan. Five minutes on foot from Republic Square, on the pink tuff side of the street.':['Կենտրոն, Երևան։ Հինգ րոպե ոտքով Հանրապետության հրապարակից՝ փողոցի վարդագույն տուֆե կողմում։','Кентрон, Ереван. Пять минут пешком от площади Республики, на стороне улицы из розового туфа.'],
'Groups':['Խմբեր','Компании'],'the long table seats fourteen':['երկար սեղանը տասնչորս հոգու համար է','за длинным столом помещается четырнадцать человек'],'Open in Google Maps':['Բացել Google Maps-ում','Открыть в Google Картах'],
'Republic Square':['Հանրապետության հրապարակ','Площадь Республики'],'Abovyan Street':['Աբովյան փողոց','Улица Абовяна'],
'Floured hands stretching a thin sheet of lavash dough':['Ալյուրոտ ձեռքերը բացում են լավաշի բարակ խմորը','Руки в муке растягивают тонкий лист теста для лаваша'],'The courtyard terrace with pink tuff walls at golden hour':['Բակի պատշգամբը՝ վարդագույն տուֆե պատերով, մայրամուտի լույսի տակ','Терраса во дворе со стенами из розового туфа в закатном свете'],
'Lavash going into the tonir':['Լավաշը մտնում է թոնիր','Лаваш отправляется в тонир'],'Lavash with white cheese and herbs':['Լավաշ՝ սպիտակ պանրով և կանաչիով','Лаваш с белым сыром и зеленью'],
'Map: Ojakh on Abovyan Street, north-east of Republic Square. Opens directions in Google Maps.':['Քարտեզ. Օջախը Աբովյան փողոցում է՝ Հանրապետության հրապարակից հյուսիս-արևելք։ Բացում է երթուղին Google Maps-ում։','Карта: «Оджах» на улице Абовяна, к северо-востоку от площади Республики. Открывает маршрут в Google Картах.'],
'Our story, Ojakh':['Մեր պատմությունը, Օջախ','Наша история, Оджах'],'Language':['Լեզու','Язык'],
'Chef\'s pick':['Շեֆի ընտրությունը','Выбор шефа'],'For two':['Երկուսի համար','На двоих'],'Spiced':['Կծու','Острое'],'Contains':['Պարունակում է՝','Содержит:'],
'gluten':['գլյուտեն','глютен'],'dairy':['կաթնամթերք','молочное'],'nuts':['ընկույզ','орехи'],'fish':['ձուկ','рыба'],'No gluten':['Առանց գլյուտենի','Без глютена'],'No dairy':['Առանց կաթնամթերքի','Без молочного'],'No nuts':['Առանց ընկույզի','Без орехов'],
'Tell us about allergies when you book. The kitchen will adapt what it can.':['Ամրագրելիս գրեք ալերգիաների մասին։ Խոհանոցը կհարմարեցնի այն, ինչ հնարավոր է։','Сообщите об аллергии при бронировании. Кухня изменит всё, что сможет.'],
'No dishes match these filters.':['Այս զտիչներով ուտեստ չկա։','Нет блюд, подходящих под эти фильтры.'],'Book a table with this dish':['Սեղան՝ այս ուտեստով','Стол с этим блюдом'],'We would like: {0}.':['Կցանկանայինք՝ {0}։','Хотим заказать: {0}.'],
'Groups and events':['Խմբեր և միջոցառումներ','Компании и события'],'Groups and events, Ojakh':['Խմբեր և միջոցառումներ, Օջախ','Компании и события, Оджах'],
'Book the long table, the courtyard or the whole of Ojakh for a group of 8 to 60.':['Ամրագրեք երկար սեղանը, բակը կամ ամբողջ Օջախը՝ 8-ից 60 հոգանոց խմբի համար։','Забронируйте длинный стол, двор или весь «Оджах» для компании от 8 до 60 человек.'],
'Bring everyone.':['Եկեք բոլորով։','Приходите все вместе.'],
'Armenian dinners are built for a crowd. Eight of you or sixty, the food still lands in the middle.':['Հայկական ընթրիքը մեծ սեղանի համար է։ Ութ հոգի լինեք, թե վաթսուն՝ ուտելիքը միևնույն է դրվում է մեջտեղում։','Армянский ужин создан для большой компании. Вас восемь или шестьдесят — еду всё равно ставят в центр стола.'],
'Birthdays, engagements, a team that has earned a long evening. Choose a space and a table menu, tell us the date, and the kitchen plans the rest with you.':['Ծննդյան օր, նշանդրեք կամ թիմ, որը վաստակել է երկար երեկո։ Ընտրեք տարածքն ու սեղանի մենյուն, ասեք օրը, և խոհանոցը մնացածը կպլանավորի ձեզ հետ։','День рождения, помолвка или команда, которая заслужила долгий вечер. Выберите пространство и меню для стола, назовите дату — остальное кухня спланирует вместе с вами.'],
'Plan your evening':['Պլանավորեք ձեր երեկոն','Спланировать вечер'],'Fewer than nine? Book a table':['Ինը հոգուց քի՞չ եք. ամրագրեք սեղան','Вас меньше девяти? Забронируйте стол'],
'at the long table':['երկար սեղանի շուրջ','за длинным столом'],'in the whole house':['ամբողջ ռեստորանում','во всём ресторане'],
'Three ways to gather':['Հավաքվելու երեք ձև','Три способа собраться'],'Every space gets its own bread from the tonir, baked when you sit down.':['Ամեն տարածքի համար լավաշը թխվում է թոնրում հենց այն պահին, երբ նստում եք։','Для каждого стола хлеб пекут в тонире, как только вы садитесь.'],
'8 to 14 guests':['8–14 հյուր','8–14 гостей'],'Up to 20 guests':['Մինչև 20 հյուր','До 20 гостей'],'Up to 60 guests':['Մինչև 60 հյուր','До 60 гостей'],
'The long table':['Երկար սեղանը','Длинный стол'],'The whole house':['Ամբողջ ռեստորանը','Весь ресторан'],
'One walnut table beside the tonir. You watch your bread go in.':['Ընկուզենու մեկ սեղան՝ թոնրի կողքին։ Տեսնում եք, թե ինչպես է ձեր հացը մտնում թոնիր։','Один ореховый стол рядом с тониром. Вы видите, как ваш хлеб отправляется в печь.'],
'Under the apricot tree, with its own door. Open May to October.':['Ծիրանենու տակ՝ առանձին մուտքով։ Բաց է մայիսից հոկտեմբեր։','Под абрикосовым деревом, с отдельным входом. Открыт с мая по октябрь.'],
"Both rooms and the kitchen's full attention, any evening except Friday and Saturday.":['Երկու սրահն էլ և խոհանոցի ողջ ուշադրությունը՝ ցանկացած երեկո, բացի ուրբաթից և շաբաթից։','Оба зала и всё внимание кухни — в любой вечер, кроме пятницы и субботы.'],
'Two table menus':['Սեղանի երկու մենյու','Два меню для стола'],'Shared plates for the whole table, priced per guest. Vegetarian guests get their own dishes at the same price.':['Ընդհանուր ուտեստներ ամբողջ սեղանի համար, գինը՝ մեկ հյուրի հաշվով։ Բուսակեր հյուրերը նույն գնով ստանում են իրենց ուտեստները։','Общие блюда на весь стол, цена указана за гостя. Гостям-вегетарианцам готовят отдельные блюда по той же цене.'],
'The hearth table':['Օջախի սեղան','Стол у очага'],'The feast':['Խնջույք','Пир'],'per guest':['մեկ հյուրի համար','за гостя'],'Everything in the hearth table':['Ամեն ինչ «Օջախի սեղանից»','Всё из «Стола у очага»'],
'When':['Ե՞րբ','Когда'],'Tell us the date.':['Ասեք օրը։','Назовите дату.'],'Which space?':['Ո՞ր տարածքը','Какое пространство?'],'Guests':['Հյուրեր','Гости'],'Fewer guests':['Ավելի քիչ հյուր','Меньше гостей'],'More guests':['Ավելի շատ հյուր','Больше гостей'],
'Which table menu?':['Ո՞ր մենյուն','Какое меню?'],'Not sure yet':['Դեռ չգիտենք','Пока не решили'],'Phone':['Հեռախոս','Телефон'],'Email':['Էլ. փոստ','Эл. почта'],
'What are you celebrating? (optional)':['Ի՞նչ եք նշում (պարտադիր չէ)','Что празднуете? (необязательно)'],'A birthday, a cake of your own, live music, a toast at nine':['Ծննդյան օր, ձեր տորթը, կենդանի երաժշտություն, կենաց՝ ժամը իննին','День рождения, свой торт, живая музыка, тост в девять'],
'Send the enquiry':['Ուղարկել հարցումը','Отправить запрос'],'Your bread goes in when you sit down':['Ձեր հացը թխվում է, երբ նստում եք','Ваш хлеб пекут, когда вы садитесь'],
'{0} to {1} guests in this space.':['Այս տարածքում՝ {0}–{1} հյուր։','В этом пространстве от {0} до {1} гостей.'],'Food for {0} guests, about':['Ուտելիք {0} հյուրի համար՝ մոտ','Еда на {0} гостей, примерно'],
'We will suggest a menu when we reply.':['Պատասխանելիս մենյու կառաջարկենք։','Мы предложим меню в ответе.'],'Choose a date from today on.':['Ընտրեք օր՝ այսօրվանից սկսած։','Выберите дату не раньше сегодняшней.'],'Tell us who to reply to.':['Գրեք՝ ում պատասխանենք։','Укажите, кому ответить.'],
'Enquiry received':['Հարցումը ստացվեց','Запрос получен'],'Thank you, {0}.':['Շնորհակալություն, {0}։','Спасибо, {0}.'],'We reply within one working day to confirm the space and plan the menu with you.':['Կպատասխանենք մեկ աշխատանքային օրվա ընթացքում՝ տարածքը հաստատելու և մենյուն ձեզ հետ պլանավորելու համար։','Мы ответим в течение одного рабочего дня, подтвердим пространство и спланируем меню вместе с вами.'],
'Space':['Տարածք','Пространство'],'Table menu':['Սեղանի մենյու','Меню для стола'],'This is a demo. Nothing was sent.':['Սա դեմո է։ Ոչինչ չի ուղարկվել։','Это демо. Ничего не отправлено.'],
'Page not found, Ojakh':['Էջը չի գտնվել, Օջախ','Страница не найдена, Оджах'],'This table is empty.':['Այս սեղանը դատարկ է։','Этот стол пуст.'],'The page you asked for is not on the menu.':['Ձեր փնտրած էջը մենյուում չկա։','Страницы, которую вы ищете, нет в меню.'],
'It may have moved, or the link may be wrong. The fire is still on, though.':['Հնարավոր է՝ էջը տեղափոխվել է, կամ հղումը սխալ է։ Բայց կրակը դեռ վառվում է։','Возможно, её перенесли или ссылка неверна. Но огонь всё ещё горит.'],'Back to the start':['Վերադառնալ սկիզբ','Вернуться на главную'],
// booking
'by the fire':['կրակի մոտ','у огня'],'in the courtyard':['բակում','во дворе'],'No occasion':['Առիթ չկա','Без повода'],'Birthday':['Ծննդյան օր','День рождения'],'Anniversary':['Տարեդարձ','Годовщина'],'Date':['Ժամադրություն','Свидание'],'Business':['Գործնական հանդիպում','Деловая встреча'],
'Pick your table':['Ընտրեք ձեր սեղանը','Выберите стол'],'Floor plan':['Սրահի հատակագիծ','План зала'],'By the fire':['Կրակի մոտ','У огня'],'Courtyard':['Բակ','Двор'],'TONIR':['ԹՈՆԻՐ','ТОНИР'],'Long table, 14':['Երկար սեղան, 14','Длинный стол, 14'],
'Free':['Ազատ','Свободен'],'Yours':['Ձերը','Ваш'],'Taken or too small':['Զբաղված կամ փոքր','Занят или мал'],'Any table is fine':['Ցանկացած սեղան','Любой стол'],
'Step 1 of 3':['Քայլ 1՝ 3-ից','Шаг 1 из 3'],'Step 2 of 3':['Քայլ 2՝ 3-ից','Шаг 2 из 3'],'Book a table.':['Ամրագրեք սեղան։','Забронируйте стол.'],'Which day?':['Ո՞ր օրը','В какой день?'],'How many of you?':['Քանի՞ հոգի եք','Сколько вас?'],'9 to 14':['9–14','9–14'],
'What time?':['Ժամը քանիսի՞ն','Во сколько?'],'Where would you like to sit?':['Որտե՞ղ կուզեիք նստել','Где хотите сидеть?'],'Anywhere':['Որտեղ էլ լինի','Где угодно'],'Your details':['Ձեր տվյալները','Ваши данные'],
'Who is coming?':['Ո՞վ է գալու','Кто придёт?'],'at':['ժամը','в'],'Name':['Անուն','Имя'],'Phone, for the text message':['Հեռախոս՝ SMS-ի համար','Телефон для SMS'],'Email, for the confirmation':['Էլ. փոստ՝ հաստատման համար','Эл. почта для подтверждения'],
'Is it an occasion?':['Առիթ կա՞','Есть повод?'],'A note for the kitchen (optional)':['Նշում խոհանոցի համար (պարտադիր չէ)','Пожелание для кухни (необязательно)'],'Ani Sargsyan':['Անի Սարգսյան','Ани Саргсян'],
'Allergies, a high chair, a cake to keep cold':['Ալերգիա, մանկական աթոռ, տորթ՝ սառնարանում պահելու համար','Аллергия, детский стул, торт, который нужно держать в холоде'],'Back':['Հետ','Назад'],'Book the table':['Ամրագրել','Забронировать'],
'Booked':['Ամրագրված է','Забронировано'],'noted.':['նշված է։','учтём.'],'Booking code':['Ամրագրման կոդ','Код брони'],'Text sent to':['SMS-ն ուղարկվեց՝','SMS отправлено на'],'Email sent to':['Նամակն ուղարկվեց՝','Письмо отправлено на'],
'Add to calendar':['Ավելացնել օրացույցում','Добавить в календарь'],'Change':['Փոխել','Изменить'],'Cancel booking':['Չեղարկել ամրագրումը','Отменить бронь'],'A preview of the messages':['Հաղորդագրությունների նախադիտում','Предпросмотр сообщений'],'now':['հիմա','сейчас'],
'Mail · Ojakh':['Փոստ · Ojakh','Почта · Ojakh'],'14 Abovyan Street, Yerevan':['Աբովյան 14, Երևան','ул. Абовяна, 14, Ереван'],'A preview of the messages. Nothing is sent in this demo.':['Հաղորդագրությունների նախադիտում։ Այս դեմոյում ոչինչ չի ուղարկվում։','Это предпросмотр сообщений. В демо ничего не отправляется.'],
'Today':['Այսօր','Сегодня'],'left':['մնաց','осталось'],'Lunch 12:00 to 16:00, dinner 18:00 to 23:00':['Ճաշ՝ 12:00–16:00, ընթրիք՝ 18:00–23:00','Обед 12:00–16:00, ужин 18:00–23:00'],
'Choose a time to see the free tables':['Ընտրեք ժամը՝ ազատ սեղանները տեսնելու համար','Выберите время, чтобы увидеть свободные столы'],'No table that size at that time.':['Այդ ժամին նման չափի սեղան չկա։','На это время нет стола такого размера.'],'Pick a day, a size and a time.':['Ընտրեք օրը, հյուրերի թիվը և ժամը։','Выберите день, число гостей и время.'],
'Your booking is cancelled.':['Ձեր ամրագրումը չեղարկված է։','Ваша бронь отменена.'],'Tell us who the table is for.':['Գրեք՝ ում անունով է սեղանը։','Укажите, на чьё имя стол.'],'A phone number with at least 8 digits.':['Հեռախոսահամար՝ առնվազն 8 թվանշանով։','Номер телефона не короче 8 цифр.'],
'An email address like name@example.am.':['Էլ. հասցե, օրինակ՝ name@example.am։','Адрес почты, например name@example.am.'],'Added':['Ավելացվեց','Добавлено'],'Dinner at Ojakh':['Ընթրիք Օջախում','Ужин в «Оджахе»'],
'Your table is waiting, {0}.':['Ձեր սեղանը սպասում է, {0}։','Ваш стол ждёт вас, {0}.'],
'Your table for {0} is booked for {1} at {2}. Code {3}. 14 Abovyan St. Reply C to cancel.':['Ձեր սեղանը {0} հոգու համար ամրագրված է՝ {1}, ժամը {2}։ Կոդ՝ {3}։ Աբովյան 14։ Չեղարկելու համար պատասխանեք C։','Стол на {0} забронирован: {1}, {2}. Код {3}. Ул. Абовяна, 14. Чтобы отменить, ответьте C.'],
'Table {0}, {1} seats, {2}':['Սեղան {0}, {1} տեղ, {2}','Стол {0}, мест: {1}, {2}'],', not available':[', հասանելի չէ',', недоступен'],'table {0}, {1}':['սեղան {0}՝ {1}','стол {0}, {1}'],'the long table':['երկար սեղան','длинный стол'],
};
const RU_IN=['в воскресенье','в понедельник','во вторник','в среду','в четверг','в пятницу','в субботу'];
const T=(s,...a)=>{let r=i<0?s:(D[s]?D[s][i]:s);a.forEach((v,k)=>r=r.split('{'+k+'}').join(v));return r};
const rules=s=>{let m;
  if(m=s.match(/^([\d ]+) AMD$/))return m[1]+(lang==='hy'?' դրամ':' драм');
  if(m=s.match(/^(\d+) dishes$/))return lang==='hy'?m[1]+' ուտեստ':m[1]+(+m[1]>=2&&+m[1]<=4?' блюда':' блюд');
  if(m=s.match(/^Open (.+)$/))return (lang==='hy'?'Բացել՝ ':'Открыть: ')+tr(m[1]);
  if(s==='40 s')return lang==='hy'?'40 վ':'40 с';
  return null};
const tr=s=>i<0?s:(D[s]?D[s][i]:rules(s)||s);
const plural=n=>{if(lang==='en')return n>=9?'9 to 14 guests':n+(n===1?' guest':' guests');if(lang==='hy')return (n>=9?'9–14':n)+' հյուր';
  return n>=9?'9–14 гостей':n+(n===1?' гость':n<5?' гостя':' гостей')};
const loc={en:'en-GB',hy:'hy-AM',ru:'ru-RU'}[lang];
const wd=iso=>new Date(iso+'T12:00:00Z');
const HY={wl:['կիրակի','երկուշաբթի','երեքշաբթի','չորեքշաբթի','հինգշաբթի','ուրբաթ','շաբաթ'],ws:['կիր','երկ','երք','չրք','հնգ','ուրբ','շբթ'],
  ml:['հունվարի','փետրվարի','մարտի','ապրիլի','մայիսի','հունիսի','հուլիսի','օգոստոսի','սեպտեմբերի','հոկտեմբերի','նոյեմբերի','դեկտեմբերի'],ms:['հնվ','փտվ','մրտ','ապր','մյս','հնս','հլս','օգս','սեպ','հոկ','նոյ','դեկ']};
// Armenian dates are written out here so they read the same in every browser
const fmt=(iso,o)=>{const d=wd(iso);if(lang!=='hy')return new Intl.DateTimeFormat(loc,{timeZone:'UTC',...o}).format(d);
  const w=o.weekday?(o.weekday==='long'?HY.wl:HY.ws)[d.getUTCDay()]:'',dm=o.day?d.getUTCDate()+' '+(o.month==='long'?HY.ml:HY.ms)[d.getUTCMonth()]:'';return [w,dm].filter(Boolean).join(', ')};
window.I18N={lang,loc,T,tr,fmt,guests:plural,
  seeYou:iso=>{const n=fmt(iso,{weekday:'long'});return lang==='en'?`See you ${n}.`:lang==='ru'?`До встречи ${RU_IN[wd(iso).getUTCDay()]}.`:`Կհանդիպենք ${n} օրը։`},
  onDay:iso=>{const n=fmt(iso,{weekday:'long'});return lang==='en'?`Your table on ${n}`:lang==='ru'?`Ваш стол ${RU_IN[wd(iso).getUTCDay()]}`:`Ձեր սեղանը՝ ${n} օրը`}};
window.T=T;
document.documentElement.lang=lang;
// static text
if(i>=0){
  const skip=n=>n.parentElement&&n.parentElement.closest('script,style,[lang=hy]:not(html),.brand');
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const nodes=[];while(n=w.nextNode())nodes.push(n);
  for(const n of nodes){if(skip(n))continue;const raw=n.nodeValue,k=raw.replace(/\s+/g,' ').trim();if(!k)continue;const v=tr(k);if(v!==k)n.nodeValue=raw.replace(/^(\s*)[\s\S]*?(\s*)$/,(_,a,b)=>(a?' ':'')+v+(b?' ':''))}
  document.querySelectorAll('[alt],[aria-label],[placeholder]').forEach(e=>{for(const a of ['alt','aria-label','placeholder']){const v=e.getAttribute(a);if(v)e.setAttribute(a,tr(v))}});
  document.title=tr(document.title);const md=document.querySelector('meta[name=description]');if(md)md.content=tr(md.content);
}
// the switch
const nav=document.querySelector('.top nav'),bookb=nav&&nav.querySelector('.bookb');
if(nav){const first=nav.querySelector('a.l');if(first)first.classList.add('home');
  const box=document.createElement('span');box.className='lang';
  box.innerHTML=`<button class="langb" aria-haspopup="true" aria-expanded="false" aria-label="${T('Language')}: ${NAMES[lang][0]}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.500 3 14.500 0 18M12 3c-3 3.500-3 14.500 0 18"/></svg><span>${NAMES[lang][1]}</span></button>
  <span class="langpop glass" hidden>${LANGS.map(l=>`<button data-lang="${l}" lang="${l}" class="${l===lang?'on':''}" ${l===lang?'aria-current="true"':''}>${NAMES[l][0]}<small>${NAMES[l][1]}</small></button>`).join('')}</span>`;
  (bookb||nav.lastChild).before(box);
  const b=box.querySelector('.langb'),pop=box.querySelector('.langpop');
  const set=o=>{pop.hidden=!o;b.setAttribute('aria-expanded',o)};
  b.addEventListener('click',e=>{e.stopPropagation();set(pop.hidden)});
  document.addEventListener('click',e=>{if(!box.contains(e.target))set(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pop.hidden){set(false);b.focus()}});
  pop.addEventListener('click',e=>{const t=e.target.closest('[data-lang]');if(!t)return;try{localStorage.setItem('ojakh-lang',t.dataset.lang);sessionStorage.setItem('tx','melt')}catch(e){}
    document.documentElement.classList.add('out-melt');setTimeout(()=>location.reload(),matchMedia('(prefers-reduced-motion: reduce)').matches?0:450)});
}
})();
