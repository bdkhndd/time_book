import {
  Aquarius,
  AquariusActive,
  Aries,
  AriesActive,
  ArrowGreenUp,
  ArrowRedDown,
  AttachSvg,
  Bag,
  Baraa,
  Bell_Notification,
  CameraSvg,
  Cancer,
  CancerActive,
  Capricorn,
  CapricornActive,
  ChevronRight,
  ChevronRightRed,
  Circle_help,
  CircleUser,
  Compass,
  Cosmetic,
  Credit_Card,
  Dan,
  Dog,
  DogActive,
  DogWhite,
  Dragon,
  DragonActive,
  DragonWhite,
  Ecologism_bonus,
  Ecologism_change,
  Ecologism_check,
  Exit,
  Facebook_line,
  File,
  GalleriaSvg,
  Gemini,
  GeminiActive,
  Gift,
  Globe,
  Goat,
  GoatActive,
  GoatWhite,
  Help,
  HelpCircle,
  Horse,
  HorseActive,
  HorseWhite,
  Image11,
  Info,
  InfoCircle,
  Instagram_line,
  Leo,
  LeoActive,
  Libra,
  LibraActive,
  LogOut,
  Mail,
  Marker,
  Monkey,
  MonkeyActive,
  MonkeyWhite,
  Notification,
  Ox,
  OxActive,
  OxWhite,
  Passcode,
  Pig,
  PigActive,
  PigWhite,
  Pin,
  Pisces,
  PiscesActive,
  Rabit,
  RabitActive,
  RabitWhite,
  Radar,
  Rat,
  RatActive,
  RatWhite,
  Right_tiny,
  Rooster,
  RoosterActive,
  RoosterWhite,
  Sagittarius,
  SagittariusActive,
  Sanal,
  Scissors,
  Scorpio,
  ScorpioActive,
  Shield,
  Snake,
  SnakeActive,
  SnakeWhite,
  Tablet,
  Taurus,
  TaurusActive,
  Tiger,
  TigerActive,
  TigerWhite,
  Twitter,
  Unlocked,
  User,
  User03,
  UserX,
  VideoSvg,
  Virgo,
  VirgoActive,
} from '../assets/svgs';
import {moderateScale} from './constants';

const news = [
  {
    time: '2024.08.24',
    name: 'Малчид, тариаланчдад дэмжлэг үзүүлэх хэрэгтэйг санууллаа',
    liked: 2,
    image: require('../assets/image/News-Image.png'),
    location: 'Архангай аймаг',
    owner: 'Хүнс, хөдөө аж ахуй, хөнгөн үйлдвэрийн яам',
    ownerImage: require('../assets/image/Org-Image.png'),
  },
  {
    time: '2024.08.24',
    name: 'Малчид, тариаланчдад дэмжлэг үзүүлэх хэрэгтэйг санууллаа',
    liked: 2,
    image: require('../assets/image/News-Image.png'),
    location: 'Архангай аймаг',
    owner: 'Хүнс, хөдөө аж ахуй, хөнгөн үйлдвэрийн яам',
    ownerImage: require('../assets/image/Org-Image.png'),
  },
  {
    time: '2024.08.24',
    name: 'Малчид, тариаланчдад дэмжлэг үзүүлэх хэрэгтэйг санууллаа',
    liked: 2,
    image: require('../assets/image/News-Image.png'),
    location: 'Архангай аймаг',
    owner: 'Хүнс, хөдөө аж ахуй, хөнгөн үйлдвэрийн яам',
    ownerImage: require('../assets/image/Org-Image.png'),
  },
];
const event = [
  {
    time: '2024.08.24',
    start: '08',
    day: '24',
    name: 'Залуу малчдын туршлага солилцох уулзалт арга хэмжээ',
    liked: 2,
    image: require('../assets/image/News-Image.png'),
    location: 'Булган аймаг, Сайхан сум',
    icon: <Pin />,
    owner: 'Монголын малчдын нэгдсэн холбоо',
    ownerImage: require('../assets/image/Org1.png'),
  },
  {
    time: '2024.08.24',
    start: '08',
    day: '24',
    name: 'Залуу малчдын туршлага солилцох уулзалт арга хэмжээ',
    liked: 2,
    image: require('../assets/image/News-Image.png'),
    location: 'Булган аймаг, Сайхан сум',
    icon: <Pin />,
    owner: 'Монголын малчдын нэгдсэн холбоо',
    ownerImage: require('../assets/image/Org1.png'),
  },
  {
    time: '2024.08.24',
    start: '08',
    day: '24',
    name: 'Залуу малчдын туршлага солилцох уулзалт арга хэмжээ',
    liked: 2,
    image: require('../assets/image/News-Image.png'),
    location: 'Булган аймаг, Сайхан сум',
    icon: <Pin />,
    owner: 'Монголын малчдын нэгдсэн холбоо',
    ownerImage: require('../assets/image/Org1.png'),
  },
];

const Constant = [
  {
    id: 35,
    name: 'Үс засуулахад сайн',
    icon: <Scissors width={moderateScale(12)} height={moderateScale(12)} />,
    bColor: ['rgba(255, 131, 17, 1)', 'rgba(255, 182, 115, 1)'],
  },
  {
    id: 36,
    name: 'Дашням, Балжиннямтай',
    bColor: ['rgb(90, 87, 246)', 'rgb(110, 112, 236)'],
    text: 'ДБ',
  },
  {
    id: 37,
    name: 'Дашнямтай',
    bColor: ['rgba(255, 131, 17, 1)', 'rgba(255, 182, 115, 1)'],
    text: 'Д',
  },
  {
    id: 38,
    name: 'Балжиннямтай',
    bColor: ['rgba(48, 181, 81, 1)', 'rgba(147, 218, 165, 1)'],
    text: 'Б',
  },
  {
    id: 39,
    name: 'Модон хохимой',
    bColor: ['rgb(255, 48, 48)', 'rgb(250, 142, 142)'],
    text: 'М',
  },
  {
    id: 40,
    name: 'Тэрсүүд',
    bColor: ['rgb(252, 0, 151)', 'rgb(200, 35, 233)'],
    text: 'Т',
  },
];

const VerificationStatus = [
  {
    id: 1,
    icon: <Dan />,
    name: 'ДАН баталгаажуулалт',
    gradientColor: ['rgba(0, 104, 178, 1)', 'rgba(0, 149, 198, 1)'],
    verify: false,
    route: 'dan',
  },
  {
    id: 2,
    icon: <Mail />,
    name: 'Утасны дугаар, цахим шуудан',
    gradientColor: ['rgba(255, 161, 0, 1)', 'rgba(255, 204, 0, 1)'],
    verify: false,
    route: 'mail',
  },
];

const myCreatedVariable = [
  {
    id: 1,
    icon: <File />,
    name: 'Пост',
    route: 'dan',
    gradientColor: ['rgba(39, 125, 255, 1)', 'rgba(194, 218, 255, 1)'],
  },
  {
    id: 2,
    icon: <Compass />,
    name: 'Аялал жуулчлал',
    route: 'mail',
    gradientColor: ['rgba(255, 35, 167, 1)', 'rgba(255, 188, 228, 1)'],
  },
  {
    id: 3,
    icon: <CircleUser />,
    name: 'Ажлын зар',
    route: 'mail',
    gradientColor: ['rgba(45, 210, 61, 1)', 'rgba(169, 235, 175, 1)'],
  },
  {
    id: 4,
    icon: <Tablet />,
    name: 'Өргөдөл гомдол',
    route: 'mail',
    gradientColor: ['rgba(255, 35, 167, 1)', 'rgba(255, 188, 228, 1)'],
  },

  {
    id: 5,
    icon: <CircleUser />,
    name: 'Захиалга',
    route: 'mail',
    gradientColor: ['rgba(45, 210, 61, 1)', 'rgba(169, 235, 175, 1)'],
  },
];

const Settings = [
  {
    id: 1,
    icon: <User />,
    name: 'Хувийн мэдээлэл',
    rightIcon: <Right_tiny />,
    rightIconType: 'arrow',
    gradientColor: ['rgba(236, 238, 242, 1)', 'rgba(246, 247, 249, 1)'],
    disable: false,
  },
  {
    id: 5,
    icon: <Credit_Card />,
    rightIcon: <Right_tiny />,
    name: 'Төлбөрийн тохиргоо',
    rightIconType: 'arrow',
    gradientColor: ['rgba(236, 238, 242, 1)', 'rgba(246, 247, 249, 1)'],
    disable: false,
  },
  {
    id: 6,
    icon: <Shield />,
    rightIcon: <Right_tiny />,
    name: 'Нэвтрэлт ба аюулгүй байдал',
    rightIconType: 'arrow',
    gradientColor: ['rgba(236, 238, 242, 1)', 'rgba(246, 247, 249, 1)'],
    disable: false,
  },
  {
    id: 7,
    icon: <Bell_Notification />,
    rightIcon: <Right_tiny />,
    name: 'Мэдэгдэл ба тохиргоо',
    rightIconType: 'arrow',
    gradientColor: ['rgba(236, 238, 242, 1)', 'rgba(246, 247, 249, 1)'],
    disable: false,
  },
  {
    id: 8,
    icon: <Gift />,
    rightIcon: <Right_tiny />,
    name: 'Урамшуулал',
    rightIconType: 'arrow',
    gradientColor: ['rgba(236, 238, 242, 1)', 'rgba(246, 247, 249, 1)'],
    disable: false,
  },
  {
    id: 9,
    icon: <Globe />,
    rightIcon: <Right_tiny />,
    name: 'Хэл солих',
    rightIconType: 'arrow',
    gradientColor: ['rgba(236, 238, 242, 1)', 'rgba(246, 247, 249, 1)'],
    disable: false,
  },
  {
    id: 9,
    icon: <Circle_help />,
    rightIcon: <Right_tiny />,
    name: 'Тусламж',
    rightIconType: 'arrow',
    gradientColor: ['rgba(236, 238, 242, 1)', 'rgba(246, 247, 249, 1)'],
    disable: false,
  },
  {
    id: 10,
    icon: <Exit />,
    name: 'Системээс гарах',
    rightIconType: 'arrow',
    rightIcon: <Right_tiny />,
    gradientColor: ['rgba(255, 225, 223, 1)', 'rgba(255, 242, 241, 1)'],
    disable: false,
    status: true,
  },
];

const Faq = [
  {
    id: 1,
    icon: <Help />,
    name: 'Түгээмэл асуулт хариулт',
    rightIcon: <ChevronRight width={20} height={20} />,
    rightIconType: 'arrow',
    gradientColor: ['rgba(236, 238, 242, 1)', 'rgba(246, 247, 249, 1)'],
    disable: false,
    route: 'help',
  },
  {
    id: 2,
    icon: <Info />,
    name: 'Бидний тухай',
    rightIcon: <ChevronRight width={20} height={20} />,
    rightIconType: 'arrow',
    gradientColor: ['rgba(236, 238, 242, 1)', 'rgba(246, 247, 249, 1)'],
    disable: false,
    route: 'info',
  },
];
const Type1 = [
  {
    id: 1,
    name: '7 Хоног',
  },
  {
    id: 2,
    name: '1 сар',
  },
  {
    id: 3,
    name: '6 сар',
  },
  {
    id: 4,
    name: '1 жил',
  },
];
const CreatePostActions = [
  {
    id: 1,
    name: 'Зураг оруулах',
    icon: <GalleriaSvg />,
    type: 'photo',
  },
  {
    id: 2,
    name: 'Файл оруулах',
    icon: <AttachSvg />,
    type: 'photo',
  },
  {
    id: 3,
    name: 'Видео оруулах',
    icon: <VideoSvg />,
    type: 'video',
  },
  {
    id: 4,
    name: 'Камераас зураг оруулах',
    icon: <CameraSvg />,
    type: 'photo',
  },
];

const TermsData = [
  {
    id: 1,
    name: 'Хэрхэн бүртгүүлэх вэ?',
    des: 'Бүртгүүлэхийн тулд аппликейшнийн баруун дээд буланд байрлах бүртгүүлэх товчийг дарна. Харгалзах талбаруудад өөрийн мэдээллээ бүрэн гүйцэд оруулсаны дараа таны утасны дугаар эсвэл имэйл хаягт 4 оронтой баталгаажуулах код ирнэ. Тухайн кодыг ашиглан баталгаажуулалт хийснээр та аппликейшнд амжилттай бүртгэлээ үүсгэх юм.',
  },
  {
    id: 2,
    name: 'Нууц үгээ хэрхэн сэргээх вэ?',
    des: 'Энэхүү арга хэмжээ нь Монголын өвлийн аялал жуулчлалыг хөгжүүлэхэд түлхэц болохоос гадна олон Улсад өөрийн орныг сурталчлахаас гадна жил бүр уламжлал зохион байгуулагдах эвент арга хэмжээний нэг болж байгаа юм. Энэхүү арга хэмжээ нь Монголын өвлийн аялал жуулчлалыг хөгжүүлэхэд түлхэц болохоос гадна олон Улсад өөрийн орныг сурталчлахаас гадна жил бүр уламжлал зохион байгуулагдах эвент арга хэмжээний нэг болж байгаа юм.',
  },
];

const InfoData = [
  {
    id: 1,
    name: 'Апп-н тухай мэдээлэл',
    des: 'Бүртгүүлэхийн тулд аппликейшнийн баруун дээд буланд байрлах бүртгүүлэх товчийг дарна. Харгалзах талбаруудад өөрийн мэдээллээ бүрэн гүйцэд оруулсаны дараа таны утасны дугаар эсвэл имэйл хаягт 4 оронтой баталгаажуулах код ирнэ. Тухайн кодыг ашиглан баталгаажуулалт хийснээр та аппликейшнд амжилттай бүртгэлээ үүсгэх юм.',
  },
  {
    id: 2,
    name: 'Нууцлалын бодлого',
    des: 'Бүртгүүлэхийн тулд аппликейшнийн баруун дээд буланд байрлах бүртгүүлэх товчийг дарна. Харгалзах талбаруудад өөрийн мэдээллээ бүрэн гүйцэд оруулсаны дараа таны утасны дугаар эсвэл имэйл хаягт 4 оронтой баталгаажуулах код ирнэ. Тухайн кодыг ашиглан баталгаажуулалт хийснээр та аппликейшнд амжилттай бүртгэлээ үүсгэх юм.',
  },

  {
    id: 3,
    name: ' Үйлчилгээний нөхцөл',
    des: 'Бүртгүүлэхийн тулд аппликейшнийн баруун дээд буланд байрлах бүртгүүлэх товчийг дарна. Харгалзах талбаруудад өөрийн мэдээллээ бүрэн гүйцэд оруулсаны дараа таны утасны дугаар эсвэл имэйл хаягт 4 оронтой баталгаажуулах код ирнэ. Тухайн кодыг ашиглан баталгаажуулалт хийснээр та аппликейшнд амжилттай бүртгэлээ үүсгэх юм.',
  },
];
const Social = [
  {
    id: 1,
    icon: <Facebook_line />,
  },
  {
    id: 2,
    icon: <Instagram_line />,
  },
  {
    id: 3,
    icon: <Twitter />,
  },
];
const raw = [
  {
    id: 1,
    title: 'Адууны цагаан шир',
    price: '50,000',
    status: 'increase',
    e: '4',
    icon: <ArrowGreenUp />,
  },
  {
    id: 2,
    title: 'Сарлагийн шир сүүлтэй',
    price: '24,000',
    e: '8',

    status: 'decrease',
    icon: <ArrowRedDown />,
  },
  {
    id: 3,
    e: '0',

    title: 'Үхрийн шир',
    price: '5,000',
    status: 'tencuu',
    // icon: <Twitter />,
  },
];
const services = [
  {
    id: 1,
    title: 'Арга хэмжээ',
    icon: <Bag />,
  },
  {
    id: 2,
    title: 'Санал асуулга',
    icon: <Sanal />,
  },
  {
    id: 3,
    title: 'Бараа бүтээгдэхүүн',
    icon: <Baraa />,
  },
  {
    id: 4,
    title: 'Арга хэмжээ',
    icon: <Sanal />,
  },
];

const sos_data = [
  {
    id: 1,
    title: 'Цагдаагийн ерөнхий газар',
    icon: <Bag />,
  },
  {
    id: 2,
    title: 'Онцгой байдлын ерөнхий газар',
    icon: <Sanal />,
  },
  {
    id: 3,
    title: 'Эмнэлэг',
    icon: <Baraa />,
  },
  {
    id: 4,
    title: 'Мал эмнэлэг',
    icon: <Sanal />,
  },
];
const livestock_data = [
  {
    id: 1,
    title: 'Мал бүртгэх',
  },
  {
    id: 2,
    title: 'Бүртгэлтэй малын мэдээлэл харах',
  },
  {
    id: 3,
    title: 'Малын өсөлт, бууралт шалгах',
  },
  {
    id: 4,
    title: 'Малын мэдээллийг засварлах, устгах',
  },
  {
    id: 5,
    title: 'Тайлан авах',
  },
];

const forest_data = [
  {
    id: 1,
    title: 'Ойн өөрчлөлтийг бүртгэх',
    icon: <Ecologism_change />,
  },
  {
    id: 2,
    title: 'Ойн нөхцөл байдал хэмжих',
    icon: <Radar />,
  },
  {
    id: 3,
    title: 'Ойжуулалтын хяналт',
    icon: <Ecologism_check />,
  },
  {
    id: 4,
    title: 'Ойн хамгаалалт урамшууллын систем',
    icon: <Ecologism_bonus />,
  },
];
const livestock_type = [
  {
    id: 1,
    title: 'Үхэр',
  },
  {
    id: 2,
    title: 'Адуу',
  },
  {
    id: 3,
    title: 'Тэмээ',
  },
  {
    id: 4,
    title: 'Хонь',
  },
  {
    id: 5,
    title: 'Ямаа',
  },
];
const breed = [
  {
    id: 1,
    title: 'Монгол үхэр',
  },
  {
    id: 2,
    title: 'Казахын цагаан толгойт',
  },
  {
    id: 3,
    title: 'Симментал',
  },
  {
    id: 4,
    title: 'Герефорд',
  },
  {
    id: 5,
    title: 'Хар алаг',
  },
  {
    id: 6,
    title: 'Улаан талын',
  },
  {
    id: 7,
    title: 'Алатау үүлдэр',
  },
];
const sex = [
  {
    id: 1,
    title: 'Эр',
  },
  {
    id: 2,
    title: 'Эм',
  },
  {
    id: 3,
    title: 'Хээлтүүлэгч',
  },
];
const Social1 = [
  {
    id: 1,
    icon: <Facebook_line />,
  },
];
const group = [
  {
    name: 'Төслийн баг',
    status: 'Нэг жуулчин, нэг хонь',
  },
  {
    name: 'Утасны дугаар',
    status: '+976 7788-9900',
  },
  {
    name: 'И-мэйл хаяг',
    status: 'info@gomongolia.mn',
  },
  {
    name: 'Вебсайт',
    status: 'www.gomongolia.mn',
  },
  {
    name: 'Үндсэн хаяг',
    status:
      'Реженси Резиденс 203 тоот, Сүхбаатар дүүрэг 1-р хороо, Улаанбаатар хот',
  },
];
const aimag = [
  {
    name: 'Аймгийн нэр',
    status: 'Булган аймаг',
  },
  {
    name: 'Утасны дугаар',
    status: '+976 7034-2441',
  },
  {
    name: 'И-мэйл хаяг',
    status: 'info@bulgan.gov.mn',
  },
  {
    name: 'Вебсайт',
    status: 'www.bulgan.gov.mn',
  },
  {
    name: 'Үндсэн хаяг',
    status:
      'Монгол улс, Булган аймаг, Булган сум, 5-р баг Чин Ван Хандоржийн талбай Булган Аймгийн Засаг Даргын Тамгын Газар',
  },
];

const NotificationData = [
  {
    type: 1,
    surname: 'Энх',
    name: 'Цаг агаарын',
    image: require('../assets/image/bayar.jpg'),
    desc: ' урьдчилан сэргийлэх мэдээлэл ирлээ.',
    time: '2',
  },
  {
    type: 2,
    surname: 'Шарав',
    name: 'Маралмаа',
    image: require('../assets/image/nomin.jpg'),
    desc: 'таны “Малчин өрх бүр өвөлжөө, хаваржаан дахь” сэтгэгдэлд хариу бичсэн байна.',
    time: '40',
  },
  {
    type: 3,
    surname: 'Батбаяр',
    name: 'Сайнбаяр',
    image: require('../assets/image/jargal.jpg'),
    desc: 'тань руу найзын хүсэлт илгээсэн байна.',
    time: '34',
  },
  {
    type: 3,
    surname: 'Батбаяр',
    name: 'Сайнбаяр',
    image: null,
    desc: 'тань руу найзын хүсэлт илгээсэн байна.',
    time: '34',
  },
];

const regionData = [
  {
    type: 1,
    surname: 'Хөвсгөл',
    count: '5.3 сая',
  },
  {
    type: 2,
    surname: 'Өвөрхангай',
    count: '5.1 сая',
  },
  {
    type: 3,
    surname: 'Архангай',
    count: '4.4 сая',
  },
  {
    type: 4,
    surname: 'Баянхонгор',
    count: '4.1 сая',
  },
  {
    type: 5,
    surname: 'Төв',
    count: '4.1 сая',
  },
];

const westScop = [
  {
    id: 1,
    name: 'Хонь',
    icon: <Aries />,
    iconActive: <AriesActive />,
    value_str: '03.21-04.19',
  },
  {
    id: 2,
    name: 'Үхэр',
    icon: <Taurus />,
    iconActive: <TaurusActive />,
    value_str: '04.20-05.20',
  },
  {
    id: 3,
    name: 'Ихэр',
    icon: <Gemini />,
    iconActive: <GeminiActive />,
    value_str: '05.21-06.21',
  },
  {
    id: 4,
    name: 'Мэлхий',
    icon: <Cancer />,
    iconActive: <CancerActive />,
    value_str: '06.22-07.22',
  },
  {
    id: 5,
    name: 'Арслан',
    icon: <Leo />,
    iconActive: <LeoActive />,
    value_str: '07.23-08.22',
  },
  {
    id: 6,
    name: 'Охин',
    icon: <Virgo />,
    iconActive: <VirgoActive />,
    value_str: '08.23-09.22',
  },
  {
    id: 7,
    name: 'Жинлүүр',
    icon: <Libra />,
    iconActive: <LibraActive />,
    value_str: '09.23-10.22',
  },
  {
    id: 8,
    name: 'Хилэнц',
    icon: <Scorpio />,
    iconActive: <ScorpioActive />,
    value_str: '10.23-11.22',
  },
  {
    id: 9,
    name: 'Нум',
    icon: <Sagittarius />,
    iconActive: <SagittariusActive />,
    value_str: '11.22-12.21',
  },
  {
    id: 10,
    name: 'Матар',
    icon: <Capricorn />,
    iconActive: <CapricornActive />,
    value_str: '12.22-01.19',
  },
  {
    id: 11,
    name: 'Хумх',
    icon: <Aquarius />,
    iconActive: <AquariusActive />,
    value_str: '01.20-02.18',
  },
  {
    id: 12,
    name: 'Загас',
    icon: <Pisces />,
    iconActive: <PiscesActive />,
    value_str: '02.19-03.20',
  },
];

const eastScop1 = [
  {
    id: 72,
    name: 'Хулгана',
    icon: <Rat />,
    iconActive: <RatActive />,
  },
  {
    id: 73,
    name: 'Үхэр',
    icon: <Ox />,
    iconActive: <OxActive />,
  },
  {
    id: 74,
    name: 'Бар',
    icon: <Tiger />,
    iconActive: <TigerActive />,
  },
  {
    id: 75,
    name: 'Туулай',
    icon: <Rabit />,
    iconActive: <RabitActive />,
  },
  {
    id: 76,
    name: 'Луу',
    icon: <Dragon />,
    iconActive: <DragonActive />,
  },

  {
    id: 77,
    name: 'Могой',
    icon: <Snake />,
    iconActive: <SnakeActive />,
  },
  {
    id: 78,
    name: 'Морь',
    icon: <Horse />,
    iconActive: <HorseActive />,
  },
  {
    id: 79,
    name: 'Хонь',
    icon: <Goat />,
    iconActive: <GoatActive />,
  },
  {
    id: 80,
    name: 'Бич',
    icon: <Monkey />,
    iconActive: <MonkeyActive />,
  },
  {
    id: 81,
    name: 'Тахиа',
    icon: <Rooster />,
    iconActive: <RoosterActive />,
  },
  {
    id: 82,
    name: 'Нохой',
    icon: <Dog />,
    iconActive: <DogActive />,
  },
  {
    id: 83,
    name: 'Гахай',
    icon: <Pig />,
    iconActive: <PigActive />,
  },
];
const eastScopDetailWhite = [
  {
    id: 1,
    icon: <RatWhite />,
  },
  {
    id: 2,
    icon: <OxWhite />,
  },
  {
    id: 3,
    icon: <TigerWhite />,
  },
  {
    id: 4,
    icon: <RabitWhite />,
  },
  {
    id: 5,
    icon: <DragonWhite />,
  },

  {
    id: 6,
    icon: <SnakeWhite />,
  },
  {
    id: 7,
    icon: <HorseWhite />,
  },
  {
    id: 8,
    icon: <GoatWhite />,
  },
  {
    id: 9,
    icon: <MonkeyWhite />,
  },
  {
    id: 10,
    icon: <RoosterWhite />,
  },
  {
    id: 11,
    icon: <DogWhite />,
  },
  {
    id: 12,
    icon: <PigWhite />,
  },
];
const Workdata = [
  {
    id: 1,
    icon: <Image11 />,
    name: 'Автомашин ашиглалтын инженер',
    company_name: 'Эвттрак ХХК',
    time: 'Бүтэн цагийн',
    location: 'Улаанбаатар, Сонгинохайрхан',
    time: '2025.04.28',
    salary_first: '2’400’000',
    salary_end: '3’2000’000',
    des: 'Энэхүү арга хэмжээ нь Монголын өвлийн аялал жуулчлалыг хөгжүүлэхэд түлхэц болохоос гадна олон Улсад өөрийн орныг сурталчлахаас гадна жил бүр уламжлал зохион байгуулагдах эвент арга хэмжээний нэг болж байгаа юм. Энэхүү арга хэмжээ нь Монголын өвлийн аялал жуулчлалыг хөгжүүлэхэд түлхэц болохоос гадна олон Улсад өөрийн орныг сурталчлахаас гадна жил бүр уламжлал зохион байгуулагдах эвент арга хэмжээний нэг болж байгаа юм.',
  },
  {
    id: 2,
    icon: <Image11 />,
    name: 'Автомашин ашиглалтын инженер',
    company_name: 'Эвттрак ХХК',
    time: 'Бүтэн цагийн',
    location: 'Улаанбаатар, Сонгинохайрхан',
    time: '2025.04.28',
    salary_first: '2’400’000',
    salary_end: '3’2000’000',
    des: 'Энэхүү арга хэмжээ нь Монголын өвлийн аялал жуулчлалыг хөгжүүлэхэд түлхэц болохоос гадна олон Улсад өөрийн орныг сурталчлахаас гадна жил бүр уламжлал зохион байгуулагдах эвент арга хэмжээний нэг болж байгаа юм. Энэхүү арга хэмжээ нь Монголын өвлийн аялал жуулчлалыг хөгжүүлэхэд түлхэц болохоос гадна олон Улсад өөрийн орныг сурталчлахаас гадна жил бүр уламжлал зохион байгуулагдах эвент арга хэмжээний нэг болж байгаа юм.',
  },
  {
    id: 3,
    icon: <Image11 />,
    name: 'Автомашин ашиглалтын инженер',
    company_name: 'Эвттрак ХХК',
    time: 'Бүтэн цагийн',
    location: 'Улаанбаатар, Сонгинохайрхан',
    time: '2025.04.28',
    salary_first: '2’400’000',
    salary_end: '3’2000’000',
    des: 'Энэхүү арга хэмжээ нь Монголын өвлийн аялал жуулчлалыг хөгжүүлэхэд түлхэц болохоос гадна олон Улсад өөрийн орныг сурталчлахаас гадна жил бүр уламжлал зохион байгуулагдах эвент арга хэмжээний нэг болж байгаа юм. Энэхүү арга хэмжээ нь Монголын өвлийн аялал жуулчлалыг хөгжүүлэхэд түлхэц болохоос гадна олон Улсад өөрийн орныг сурталчлахаас гадна жил бүр уламжлал зохион байгуулагдах эвент арга хэмжээний нэг болж байгаа юм.',
  },
  {
    id: 4,
    icon: <Image11 />,
    name: 'Автомашин ашиглалтын инженер',
    company_name: 'Эвттрак ХХК',
    time: 'Бүтэн цагийн',
    location: 'Улаанбаатар, Сонгинохайрхан',
    time: '2025.04.28',
    salary_first: '2’400’000',
    salary_end: '3’2000’000',
    des: 'Энэхүү арга хэмжээ нь Монголын өвлийн аялал жуулчлалыг хөгжүүлэхэд түлхэц болохоос гадна олон Улсад өөрийн орныг сурталчлахаас гадна жил бүр уламжлал зохион байгуулагдах эвент арга хэмжээний нэг болж байгаа юм. Энэхүү арга хэмжээ нь Монголын өвлийн аялал жуулчлалыг хөгжүүлэхэд түлхэц болохоос гадна олон Улсад өөрийн орныг сурталчлахаас гадна жил бүр уламжлал зохион байгуулагдах эвент арга хэмжээний нэг болж байгаа юм.',
  },
];

// time book datas
const service_data = [
  {
    id: 1,
    icon: <Cosmetic />,
    name: 'Үсний салон',
  },
  {
    id: 2,
    icon: <Cosmetic />,
    name: 'Гоо сайхан',
  },
  {
    id: 3,
    icon: <Cosmetic />,
    name: 'Урлан',
  },
  {
    id: 4,
    icon: <Cosmetic />,
    name: 'СПА, массаж',
  },
  {
    id: 5,
    icon: <Cosmetic />,
    name: 'Бариа засал',
  },
  {
    id: 6,
    icon: <Cosmetic />,
    name: 'Эмнэлэг',
  },
  {
    id: 7,
    icon: <Cosmetic />,
    name: 'Сэтгэл зүйч',
  },
  {
    id: 8,
    icon: <Cosmetic />,
    name: 'Ресторан',
  },
];

export {
  TermsData,
  Social,
  group,
  aimag,
  Social1,
  services,
  news,
  event,
  raw,
  NotificationData,
  Type1,
  westScop,
  eastScop1,
  eastScopDetailWhite,
  VerificationStatus,
  Settings,
  Constant,
  CreatePostActions,
  Workdata,
  Faq,
  InfoData,
  sos_data,
  regionData,
  livestock_data,
  livestock_type,
  breed,
  sex,
  forest_data,
  myCreatedVariable,
  service_data,
};
