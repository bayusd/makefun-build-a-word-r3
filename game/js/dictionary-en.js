// English word dictionary for BUILD A WORD — Golden Chain: every playable word (3-7 letters) with its Indonesian gloss, word validation, and base score by length.
var THEME_PAIRS_BEACH = [
  "BEACH:pantai", "WAVE:ombak", "SAND:pasir", "SHELL:kerang", "TIDE:pasang", "SUN:matahari", "SEA:laut",
  "BOAT:perahu", "PEARL:mutiara", "CORAL:karang", "ISLAND:pulau", "SHORE:tepi pantai", "COAST:pesisir",
  "SAIL:layar", "ANCHOR:jangkar", "CRAB:kepiting", "FISH:ikan", "SURF:selancar", "PALM:palem",
  "BREEZE:angin sepoi", "LAGOON:laguna", "CLIFF:tebing", "DUNE:bukit pasir", "BAY:teluk", "TURTLE:penyu",
  "SHARK:hiu", "WHALE:paus", "SEAL:anjing laut", "SANDAL:sandal", "TOWEL:handuk", "SUMMER:musim panas"
];
var THEME_PAIRS_FOREST = [
  "TREE:pohon", "LEAF:daun", "RIVER:sungai", "STONE:batu", "BIRD:burung", "WIND:angin", "BAMBOO:bambu",
  "FOREST:hutan", "MOSS:lumut", "FERN:pakis", "ROOT:akar", "BRANCH:cabang", "SEED:biji", "RAIN:hujan",
  "CLOUD:awan", "OWL:burung hantu", "FOX:rubah", "DEER:rusa", "BEAR:beruang", "WOLF:serigala",
  "PINE:pinus", "MAPLE:maple", "BERRY:beri", "NEST:sarang", "LAKE:danau", "POND:kolam", "TRAIL:jalur",
  "CAMP:kemah", "HONEY:madu", "BEE:lebah", "ANT:semut", "FROG:katak"
];
var THEME_PAIRS_CANYON = [
  "DESERT:gurun", "CANYON:ngarai", "CACTUS:kaktus", "CAMEL:unta", "ROCK:batu karang", "OASIS:oasis",
  "HEAT:panas", "DUST:debu", "EAGLE:elang", "SNAKE:ular", "LIZARD:kadal", "GORGE:jurang",
  "GOLD:emas", "MINE:tambang", "RANCH:peternakan", "HORSE:kuda", "COWBOY:koboi", "CACTI:kaktus",
  "MESA:mesa", "CLIFF:tebing", "DUNE:bukit pasir", "SAND:pasir", "SUN:matahari", "BONE:tulang",
  "WAGON:gerobak", "BOOTS:sepatu bot", "HAT:topi", "WEST:barat", "DRY:kering", "HOT:panas terik"
];
var THEME_PAIRS_SNOW = [
  "SNOW:salju", "PEAK:puncak", "ICE:es", "WINTER:musim dingin", "FROST:embun beku", "STORM:badai",
  "MOUNT:gunung", "CASTLE:istana", "STAR:bintang", "MOON:bulan", "SKY:langit", "NORTH:utara",
  "CAVE:gua", "COLD:dingin", "WHITE:putih", "LIGHT:cahaya", "AURORA:aurora", "SLED:kereta salju",
  "SKI:ski", "COAT:mantel", "GLOVE:sarung tangan", "SCARF:syal", "CABIN:kabin", "FIRE:api",
  "BEAR:beruang", "WOLF:serigala", "PINE:pinus", "LAKE:danau", "WIND:angin", "NIGHT:malam"
];
var WORD_PAIRS_ANIMALS = [
  "CAT:kucing", "DOG:anjing", "HORSE:kuda", "COW:sapi", "PIG:babi", "HEN:ayam betina", "DUCK:bebek",
  "GOAT:kambing", "SHEEP:domba", "MOUSE:tikus", "RAT:tikus besar", "LION:singa", "TIGER:harimau",
  "MONKEY:monyet", "RABBIT:kelinci", "TURTLE:penyu", "SNAKE:ular", "FROG:katak",
  "SHARK:hiu", "WHALE:paus", "CRAB:kepiting", "SHRIMP:udang", "SNAIL:siput", "BEE:lebah", "ANT:semut",
  "SPIDER:laba-laba", "BAT:kelelawar", "EAGLE:elang", "PENGUIN:penguin",
  "PANDA:panda", "KOALA:koala", "ZEBRA:zebra", "GIRAFFE:jerapah", "HIPPO:kuda nil", "RHINO:badak",
  "OCTOPUS:gurita", "SQUID:cumi", "SEAL:anjing laut", "OTTER:berang-berang",
  "BEAVER:biwara", "SKUNK:sigung", "RACCOON:rakun",
  "CHICKEN:ayam", "ROOSTER:ayam jantan", "GOOSE:angsa", "SWAN:angsa putih", "PIGEON:merpati",
  "PARROT:burung beo", "PEACOCK:merak", "OSTRICH:burung unta", "CAMEL:unta",
  "DONKEY:keledai", "MULE:bagal", "BUFFALO:kerbau", "DEER:rusa", "MOOSE:rusa besar",
  "WOLF:serigala", "FOX:rubah", "BEAR:beruang", "HYENA:hiena", "CHEETAH:citah", "LEOPARD:macan tutul",
  "JAGUAR:jaguar", "GORILLA:gorila", "CHIMP:simpanse", "LEMUR:lemur", "SLOTH:kungkang", "MOLE:tikus tanah",
  "WORM:cacing", "CRICKET:jankrik", "BEETLE:kumbang", "LADYBUG:kepik", "MOTH:ngengat", "FLY:lalat",
  "CRAB:kepiting", "LOBSTER:lobster",
  "CLAM:kerang", "OYSTER:tiram", "DOLPHIN:lumba-lumba"
];
var WORD_PAIRS_FOOD = [
  "RICE:nasi", "BREAD:roti", "CAKE:kue", "PIE:pai", "COOKIE:biskuit", "CANDY:permen", "COCOA:kakao",
  "SUGAR:gula", "SALT:garam", "PEPPER:lada", "HONEY:madu", "MILK:susu", "CHEESE:keju", "BUTTER:mentega",
  "EGG:telur", "MEAT:daging", "CHICKEN:ayam", "FISH:ikan", "SOUP:sup", "SALAD:salad", "PIZZA:piza",
  "PASTA:pasta", "NOODLE:mie", "SUSHI:sushi", "TACO:tako", "BURGER:burger", "TOAST:roti panggang",
  "APPLE:apel", "BANANA:pisang", "ORANGE:jeruk", "GRAPE:anggur", "MANGO:mangga", "MELON:melon",
  "LEMON:lemon", "LIME:jeruk nipis", "PEACH:persik", "PEAR:pir", "PLUM:prem", "CHERRY:ceri",
  "BERRY:beri", "KIWI:kiwi", "PAPAYA:pepaya", "COCONUT:kelapa",
  "CARROT:wortel", "POTATO:kentang", "TOMATO:tomat",
  "ONION:bawang", "GARLIC:bawang putih", "CORN:jagung", "BEAN:kacang", "PEA:kacang polong",
  "CABBAGE:kubis", "LETTUCE:selada", "SPINACH:bayam", "PUMPKIN:labu",
  "COFFEE:kopi", "TEA:teh", "JUICE:jus", "WATER:air", "SODA:soda", "COCOA:kakao",
  "CREAM:krim", "YOGURT:yogurt", "PANCAKE:panekuk", "WAFFLE:wafel", "TOAST:roti panggang",
  "JAM:selai", "PEANUT:kacang tanah", "ALMOND:almond", "WALNUT:kenari",
  "OAT:gandum", "WHEAT:gandum", "FLOUR:tepung", "YEAST:ragi", "VINEGAR:cuka", "OIL:minyak",
  "SAUCE:saus", "KETCHUP:saus tomat", "MUSTARD:mustar", "MAYO:mayones", "SPICE:rempah", "HERB:herba",
  "BASIL:kemangi", "MINT:daun mint", "GINGER:jahe", "VANILLA:vanili"
];
var WORD_PAIRS_HOME = [
  "HOUSE:rumah", "HOME:rumah", "ROOM:ruangan", "DOOR:pintu", "WINDOW:jendela", "WALL:dinding",
  "ROOF:atap", "FLOOR:lantai", "STAIR:tangga", "TABLE:meja", "CHAIR:kursi", "BED:tempat tidur",
  "SOFA:sofa", "LAMP:lampu", "CLOCK:jam", "MIRROR:cermin", "CURTAIN:gorden", "CARPET:karpet",
  "KITCHEN:dapur", "GARDEN:kebun", "YARD:halaman", "FENCE:pagar", "GATE:gerbang",
  "KEY:kunci", "LOCK:gembok", "PHONE:telepon", "LAPTOP:laptop", "RADIO:radio",
  "BOOK:buku", "PAPER:kertas", "PENCIL:pensil", "PEN:pena", "ERASER:penghapus", "RULER:penggaris",
  "BAG:tas", "BOX:kotak", "BASKET:keranjang", "BOTTLE:botol", "CUP:cangkir", "GLASS:gelas",
  "PLATE:piring", "BOWL:mangkuk", "SPOON:sendok", "FORK:garpu", "KNIFE:pisau", "TOWEL:handuk",
  "SOAP:sabun", "BRUSH:sikat",
  "COMB:sisir", "NEEDLE:jarum", "THREAD:benang", "BUTTON:kancing", "ZIPPER:ritsleting",
  "SHIRT:kemeja", "DRESS:gaun", "SKIRT:rok", "PANTS:celana", "SHORTS:celana pendek", "JACKET:jaket",
  "COAT:mantel", "HAT:topi", "CAP:topi", "SHOE:sepatu", "SOCK:kaus kaki", "GLOVE:sarung tangan",
  "SCARF:syal", "BELT:ikat pinggang", "WATCH:jam tangan", "RING:cincin", "GEM:permata",
  "SCHOOL:sekolah", "CLASS:kelas", "TEACHER:guru", "STUDENT:siswa", "LESSON:pelajaran", "STUDY:belajar",
  "EXAM:ujian", "TEST:tes", "GRADE:nilai", "DESK:meja belajar", "BOARD:papan tulis", "CHALK:kapur",
  "MAP:peta", "GLOBE:bola dunia", "LETTER:surat", "WORD:kata", "STORY:cerita", "SONG:lagu",
  "MUSIC:musik", "GUITAR:gitar", "PIANO:piano", "DRUM:drum", "VIOLIN:biola", "FLUTE:seruling",
  "GAME:permainan", "TOY:mainan", "BALL:bola", "DOLL:boneka", "KITE:layangan", "PUZZLE:teka-teki",
  "CHESS:catur", "CARD:kartu", "DICE:dadu", "BLOCK:balok", "ROBOT:robot", "ROCKET:roket"
];
var WORD_PAIRS_WORLD = [
  "SUN:matahari", "MOON:bulan", "STAR:bintang", "SKY:langit", "CLOUD:awan", "RAIN:hujan", "SNOW:salju",
  "WIND:angin", "STORM:badai", "THUNDER:guntur", "RAINBOW:pelangi", "EARTH:bumi",
  "WORLD:dunia", "OCEAN:samudra", "SEA:laut", "LAKE:danau", "RIVER:sungai", "STREAM:aliran",
  "MOUNT:gunung", "HILL:bukit", "VALLEY:lembah", "FOREST:hutan",
  "JUNGLE:rimba", "DESERT:gurun", "ISLAND:pulau", "BEACH:pantai", "CAVE:gua", "ROCK:batu",
  "STONE:batu", "SAND:pasir", "DIRT:tanah", "MUD:lumpur", "GRASS:rumput", "FLOWER:bunga",
  "ROSE:mawar", "TULIP:tulip", "DAISY:bunga aster", "LEAF:daun",
  "TREE:pohon", "BRANCH:cabang", "ROOT:akar", "SEED:biji", "FRUIT:buah", "FIRE:api", "ICE:es",
  "SMOKE:asap", "FLAME:nyala api", "SPARK:percikan", "GOLD:emas", "SILVER:perak", "DIAMOND:berlian",
  "RUBY:rubi", "PEARL:mutiara", "CRYSTAL:kristal", "CITY:kota", "TOWN:kota kecil", "VILLAGE:desa",
  "STREET:jalan", "ROAD:jalan raya", "BRIDGE:jembatan", "CASTLE:istana", "PALACE:istana",
  "TOWER:menara", "HOUSE:rumah", "FARM:pertanian", "BARN:lumbung", "FIELD:ladang", "MARKET:pasar",
  "SHOP:toko", "STORE:toko", "BAKERY:toko roti", "MUSEUM:museum",
  "PARK:taman", "ZOO:kebun binatang", "CIRCUS:sirkus", "THEATER:teater", "CINEMA:bioskop",
  "TRAIN:kereta", "PLANE:pesawat", "BOAT:perahu", "SHIP:kapal", "CAR:mobil", "BUS:bus",
  "BIKE:sepeda", "TRUCK:truk", "ROCKET:roket", "METRO:kereta kota"
];
var WORD_PAIRS_ACTION = [
  "RUN:lari", "WALK:jalan kaki", "JUMP:lompat", "SWIM:renang", "FLY:terbang", "CLIMB:memanjat",
  "DANCE:menari", "SING:bernyanyi", "READ:membaca", "WRITE:menulis", "DRAW:menggambar", "PAINT:melukis",
  "PLAY:bermain", "WORK:bekerja", "STUDY:belajar", "TEACH:mengajar", "LEARN:belajar", "EAT:makan",
  "DRINK:minum", "SLEEP:tidur", "WAKE:bangun", "DREAM:bermimpi", "LAUGH:tertawa", "SMILE:tersenyum",
  "CRY:menangis", "SHOUT:berteriak", "WHISPER:berbisik", "LISTEN:mendengarkan", "SPEAK:berbicara",
  "TALK:berbicara", "ASK:bertanya", "ANSWER:menjawab", "HELP:membantu", "GIVE:memberi", "TAKE:mengambil",
  "BRING:membawa", "CARRY:membawa", "CATCH:menangkap", "THROW:melempar", "KICK:menendang", "HIT:memukul",
  "PUSH:mendorong", "PULL:menarik", "OPEN:membuka", "CLOSE:menutup", "BUILD:membangun", "MAKE:membuat",
  "COOK:memasak", "BAKE:memanggang", "WASH:mencuci", "CLEAN:membersihkan", "SWEEP:menyapu",
  "PLANT:menanam", "GROW:tumbuh", "WATER:menyiram", "PICK:memetik", "CUT:memotong", "FIX:memperbaiki",
  "WIN:menang", "LOSE:kalah", "RACE:balapan", "HUNT:berburu", "FISH:memancing", "CAMP:berkemah",
  "TRAVEL:berwisata", "VISIT:berkunjung", "EXPLORE:menjelajah", "SEARCH:mencari", "FIND:menemukan",
  "HIDE:bersembunyi", "CHASE:mengejar", "ESCAPE:melarikan diri", "RESCUE:menyelamatkan", "SAVE:menyelamatkan",
  "LOVE:cinta", "LIKE:suka", "HATE:benci", "WANT:ingin", "NEED:butuh", "HOPE:berharap", "WISH:berharap",
  "THINK:berpikir", "KNOW:tahu", "FORGET:lupa", "BELIEVE:percaya", "TRUST:percaya",
  "WAIT:menunggu", "START:mulai", "STOP:berhenti", "FINISH:selesai", "BEGIN:mulai", "END:selesai",
  "COME:datang", "LEAVE:pergi", "ARRIVE:tiba", "RETURN:kembali", "STAY:tinggal",
  "SIT:duduk", "STAND:berdiri", "LIE:berbaring", "BEND:membungkuk", "TURN:berputar", "SPIN:berputar",
  "SHAKE:bergoyang", "WAVE:melambai", "POINT:menunjuk", "TOUCH:menyentuh", "HOLD:memegang", "DROP:menjatuhkan"
];
var WORD_PAIRS_FEEL = [
  "HAPPY:senang", "SAD:sedih", "ANGRY:marah", "SCARED:takut", "BRAVE:berani", "PROUD:bangga",
  "SHY:malu", "KIND:baik hati", "FUNNY:lucu", "SILLY:konyol", "SMART:pintar", "WISE:bijak",
  "STRONG:kuat", "WEAK:lemah", "FAST:cepat", "SLOW:lambat", "BIG:besar", "SMALL:kecil",
  "TALL:tinggi", "SHORT:pendek", "LONG:panjang", "WIDE:lebar", "DEEP:dalam", "HIGH:tinggi",
  "LOW:rendah", "HOT:panas", "COLD:dingin", "WARM:hangat", "COOL:sejuk", "WET:basah", "DRY:kering",
  "SOFT:lembut", "HARD:keras", "ROUGH:kasar", "SMOOTH:halus", "BRIGHT:cerah", "DARK:gelap",
  "LIGHT:terang", "LOUD:keras bunyinya", "QUIET:tenang", "SWEET:manis", "SOUR:asam", "BITTER:pahit",
  "SALTY:asin", "SPICY:pedas", "FRESH:segar", "CLEAN:bersih", "DIRTY:kotor", "NEW:baru", "OLD:tua",
  "YOUNG:muda", "GOOD:baik", "BAD:buruk", "GREAT:hebat", "BEST:terbaik", "FIRST:pertama",
  "LAST:terakhir", "EARLY:awal", "LATE:terlambat", "READY:siap", "BUSY:sibuk", "FREE:bebas",
  "FULL:penuh", "EMPTY:kosong", "HEAVY:berat", "RED:merah", "BLUE:biru",
  "GREEN:hijau", "YELLOW:kuning", "ORANGE:oranye", "PURPLE:ungu", "PINK:merah muda", "BROWN:cokelat",
  "BLACK:hitam", "WHITE:putih", "GRAY:abu-abu", "GOLDEN:emas", "SHINY:berkilau", "MAGIC:ajaib",
  "SECRET:rahasia", "HIDDEN:tersembunyi", "LOST:hilang", "FOUND:ditemukan", "LUCKY:beruntung",
  "ROYAL:kerajaan", "WILD:liar", "TAME:jinak", "SAFE:aman"
];
var WORD_PAIRS_BODY = [
  "HEAD:kepala", "HAIR:rambut", "FACE:wajah", "EYE:mata", "NOSE:hidung", "MOUTH:mulut", "EAR:telinga",
  "TOOTH:gigi", "TONGUE:lidah", "NECK:leher", "ARM:lengan", "HAND:tangan", "FINGER:jari",
  "LEG:kaki", "FOOT:kaki", "KNEE:lutut", "BACK:punggung", "HEART:jantung", "BRAIN:otak",
  "BONE:tulang", "SKIN:kulit", "BLOOD:darah", "CHEEK:pipi", "CHIN:dagu",
  "ELBOW:siku", "WRIST:pergelangan tangan", "ANKLE:pergelangan kaki", "TOE:jari kaki", "NAIL:kuku",
  "FAMILY:keluarga", "MOTHER:ibu", "FATHER:ayah", "SISTER:kakak perempuan", "BROTHER:kakak laki-laki",
  "BABY:bayi", "CHILD:anak", "FRIEND:teman", "KING:raja", "QUEEN:ratu", "PRINCE:pangeran",
  "KNIGHT:ksatria", "WIZARD:penyihir", "WITCH:penyihir perempuan", "DRAGON:naga",
  "UNICORN:unicorn", "MERMAID:putri duyung", "FAIRY:peri", "GIANT:raksasa", "PIRATE:bajak laut",
  "SAILOR:pelaut", "FARMER:petani", "DOCTOR:dokter", "NURSE:perawat", "TEACHER:guru", "BAKER:tukan roti",
  "ARTIST:seniman", "SINGER:penyanyi", "DANCER:penari", "WRITER:penulis", "ACTOR:aktor",
  "DAY:hari", "NIGHT:malam", "MORNING:pagi", "EVENING:sore", "WEEK:minggu", "MONTH:bulan",
  "YEAR:tahun", "TIME:waktu", "TODAY:hari ini", "SPRING:musim semi",
  "SUMMER:musim panas", "AUTUMN:musim gugur", "WINTER:musim dingin", "SEASON:musim",
  "HOLIDAY:liburan", "PARTY:pesta", "GIFT:hadiah", "PRIZE:hadiah", "JEWEL:permata", "MAP:peta",
  "KEY:kunci", "DOOR:pintu", "BRIDGE:jembatan", "TUNNEL:terowongan", "PATH:jalan setapak", "TRAIL:jalur"
];
var ALL_WORD_PAIRS = [].concat(
  THEME_PAIRS_BEACH, THEME_PAIRS_FOREST, THEME_PAIRS_CANYON, THEME_PAIRS_SNOW,
  WORD_PAIRS_ANIMALS, WORD_PAIRS_FOOD, WORD_PAIRS_HOME, WORD_PAIRS_WORLD,
  WORD_PAIRS_ACTION, WORD_PAIRS_FEEL, WORD_PAIRS_BODY
);
var GLOSS_EN = {};
var WORDS_EN = [];
ALL_WORD_PAIRS.forEach(function (pair) {
  var cut = pair.indexOf(":");
  var word = pair.slice(0, cut);
  var gloss = pair.slice(cut + 1);
  if (!/^[A-Z]{3,7}$/.test(word)) return;
  if (!GLOSS_EN[word]) {
    WORDS_EN.push(word);
    GLOSS_EN[word] = gloss;
  }
});
var WORD_SET_EN = new Set(WORDS_EN);
var WORD_PREFIX_EN = new Set();
WORDS_EN.forEach(function (w) {
  for (var i = 1; i < w.length; i++) WORD_PREFIX_EN.add(w.slice(0, i));
});
var MAX_WORD_LEN = 7;
function isValidWord(word) {
  return typeof word === "string" && WORD_SET_EN.has(word.toUpperCase());
}
function wordScoreBase(word) {
  var n = typeof word === "string" ? word.length : 0;
  return n * 30;
}
function glossFor(word) {
  return GLOSS_EN[String(word || "").toUpperCase()] || "";
}
function themeWordsForZone(zoneId) {
  if (zoneId === "beach") return THEME_PAIRS_BEACH.map(function (p) { return p.split(":")[0]; });
  if (zoneId === "forest") return THEME_PAIRS_FOREST.map(function (p) { return p.split(":")[0]; });
  if (zoneId === "canyon") return THEME_PAIRS_CANYON.map(function (p) { return p.split(":")[0]; });
  return THEME_PAIRS_SNOW.map(function (p) { return p.split(":")[0]; });
}
