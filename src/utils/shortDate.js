import moment from 'moment';
import {
  AdIcon,
  Ajiliin_bair,
  Anket,
  Arkhangai,
  ArticleIcon,
  Australia,
  Aylal,
  BayanKhongor,
  Bayanulgii,
  Bonus,
  Bulgan,
  Bulgaria,
  Bus,
  Canada,
  Canada_dollar,
  China,
  Cloudy_line,
  Cloudy_line_2,
  CountPetsIcon,
  CurrencyIcon,
  Czech_republic,
  Darkhan,
  DefendingSoilIcon,
  Denmark,
  Desertification,
  DogWhite,
  Dornod,
  Dornogovi,
  DragonWhite,
  Drizzle_line,
  Dundgovi,
  Egypt,
  EnvironmentIcon,
  European,
  FolderIcon,
  ForestManagementIcon,
  GoatWhite,
  GovermentIcon,
  Govialtai,
  Govisumber,
  Hail,
  HealthIcon,
  Heavy_showers_line,
  HongKong,
  HoroscopeIcon,
  HorseWhite,
  Hungaria,
  India,
  Indoneasia,
  Japan,
  Kazakhstan,
  Khentii,
  Khovd,
  Khuvsgul,
  Kuwait,
  Mal,
  Malaysia,
  Malchin_tv,
  MapIcon,
  MonkeyWhite,
  MyCreatedIcon,
  Nepal,
  New_zealand,
  NewsIcon,
  North_korea,
  Norway,
  Omnogovi,
  OrderIcon,
  Orkhon,
  Ovorkhangai,
  OxWhite,
  PigWhite,
  Poland,
  ProduceIcon,
  RabitWhite,
  Rainy_line,
  RatWhite,
  RawMaterialIcon,
  RoosterWhite,
  Russia,
  SDR,
  Selenge,
  Showers_line,
  Singapor_dollar,
  Singapore,
  SnakeWhite,
  Snowflake,
  Snowy_line,
  Sos,
  South_africa,
  Southkorea,
  Suhbaatar,
  Sun_Cloudy_line,
  Sweden,
  Switzerland,
  Taiwan,
  Teever,
  Thailand,
  Thunderstorms,
  TigerWhite,
  TourIcon,
  TrainingIcon,
  Turkey,
  Tuv,
  Uilchilgee,
  Ukraine,
  Ulaanbaatar,
  Ulhudluh,
  United_arab_emirates_uea,
  United_kingdom,
  United_states,
  Uvs,
  Vietnam,
  WeatherIcon,
  XAG,
  XAU,
  Zavkhan,
} from '../assets/svgs';
import CText from '../components/common/CText';
import {View} from 'react-native';
import {commonColor, styles} from '../themes';
import {moderateScale} from '../common/constants';
import {StackNav} from '../navigation/NavigationKeys';
import {TabRoute} from '../navigation/NavigationRoutes';

export function sToDay(date) {
  if (!date) return '';
  const formattedDate = moment(date).format('dddd');

  let day;
  if (formattedDate === 'Monday') {
    day = formattedDate === 'Monday' && 'Да';
  } else if (formattedDate === 'Tuesday') {
    day = formattedDate === 'Tuesday' && 'Мя';
  } else if (formattedDate === 'Wednesday') {
    day = formattedDate === 'Wednesday' && 'Лх';
  } else if (formattedDate === 'Thursday') {
    day = formattedDate === 'Thursday' && 'Пү';
  } else if (formattedDate === 'Friday') {
    day = formattedDate === 'Friday' && 'Ба';
  } else if (formattedDate === 'Saturday') {
    day = formattedDate === 'Saturday' && 'Бя';
  } else if (formattedDate === 'Sunday') {
    day = formattedDate === 'Sunday' && 'Ня';
  }

  return day;
}

const monthsMongolian = [
  'Нэгдүгээр сар', // January
  'Хоёрдугаар сар', // February
  'Гуравдугаар сар', // March
  'Дөрөвдүгээр сар', // April
  'Тавдугаар сар', // May
  'Зургаадугаар сар', // June
  'Тамдугаар сар', // July
  'Наймдугаар сар', // August
  'Есдүгээр сар', // September
  'Аравдугаар сар', // October
  'Арваннэгдүгээр сар', // November
  'Арванхоёрдугаар сар', // December
];
export default function weekdaysMongolian() {
  return [
    'Да', // Monday
    'Мя', // Tuesday
    'Лх', // Wednesday
    'Пү', // Thursday
    'Ба', // Friday
    'Бя', // Saturday
    'Ня', // Sunday
  ];
}
export function sToAimagImage(id) {
  let content;

  switch (id) {
    case 33:
      content = <Arkhangai />;
      break;
    case 34:
      content = <Bayanulgii />;
      break;
    case 35:
      content = <BayanKhongor />;
      break;
    case 36:
      content = <Bulgan />;
      break;
    case 37:
      content = <Govialtai />;
      break;
    case 54:
      content = <Govisumber />;
      break;
    case 51:
      content = <Darkhan />;
      break;
    case 38:
      content = <Dornogovi />;
      break;
    case 39:
      content = <Dornod />;
      break;
    case 40:
      content = <Dundgovi />;
      break;
    case 41:
      content = <Zavkhan />;
      break;
    case 53:
      content = <Orkhon />;
      break;
    case 42:
      content = <Ovorkhangai />;
      break;
    case 43:
      content = <Omnogovi />;
      break;
    case 44:
      content = <Suhbaatar />;
      break;
    case 45:
      content = <Selenge />;
      break;
    case 46:
      content = <Tuv />;
      break;
    case 47:
      content = <Uvs />;
      break;
    case 52:
      content = <Ulaanbaatar />;
      break;
    case 48:
      content = <Khovd />;
      break;
    case 48:
      content = <Khuvsgul />;
      break;
    case 50:
      content = <Khentii />;
      break;
    default:
      content = '';
  }
  return content;
}
export function sCurrency(name) {
  if (!name) return ['', ''];

  let content, label;

  switch (name) {
    case 'USD':
      content = <United_states />;
      label = 'US Dollar';
      break;
    case 'EUR':
      content = <European />;
      label = 'Euro';
      break;
    case 'JPY':
      content = <Japan />;
      label = 'Japanese Yen';
      break;
    case 'SEK':
      content = <Sweden />;
      label = 'British Pound';
      break;
    case 'GBP':
      content = <United_kingdom />;
      label = 'British Pound';
      break;

    case 'BGN':
      content = <Bulgaria />;
      label = 'British Pound';
      break;

    case 'HUF':
      content = <Hungaria />;
      label = 'British Pound';
      break;

    case 'EGP':
      content = <Egypt />;
      label = 'British Pound';
      break;

    case 'INR':
      content = <India />;
      label = 'British Pound';
      break;

    case 'HKD':
      content = <HongKong />;
      label = 'British Pound';
      break;

    case 'RUB':
      content = <Russia />;
      label = 'British Pound';
      break;

    case 'KZT':
      content = <Kazakhstan />;
      label = 'British Pound';
      break;

    case 'CNY':
      content = <China />;
      label = 'British Pound';
      break;
    case 'KRW':
      content = <Southkorea />;
      label = 'British Pound';
      break;
    case 'KPW':
      content = <North_korea />;
      label = 'British Pound';
      break;
    case 'CAD':
      content = <Canada />;
      label = 'British Pound';
      break;
    case 'AUD':
      content = <Australia />;
      label = 'British Pound';
      break;
    case 'CZK':
      content = <Czech_republic />;
      label = 'British Pound';
      break;
    case 'TWD':
      content = <Taiwan />;
      label = 'British Pound';
      break;
    case 'THB':
      content = <Thailand />;
      label = 'British Pound';
      break;
    case 'IDR':
      content = <Indoneasia />;
      label = 'British Pound';
      break;
    case 'MYR':
      content = <Malaysia />;
      label = 'British Pound';
      break;
    case 'SGD':
      content = <Singapore />;
      label = 'British Pound';
      break;
    case 'AED':
      content = <United_arab_emirates_uea />;
      label = 'British Pound';
      break;
    case 'KWD':
      content = <Kuwait />;
      label = 'British Pound';
      break;
    case 'NZD':
      content = <New_zealand />;
      label = 'British Pound';
      break;
    case 'DKK':
      content = <Denmark />;
      label = 'British Pound';
      break;
    case 'UAH':
      content = <Ukraine />;
      label = 'British Pound';
      break;
    case 'NOK':
      content = <Norway />;
      label = 'British Pound';
      break;
    case 'NPR':
      content = <Nepal />;
      label = 'British Pound';
      break;
    case 'ZAR':
      content = <South_africa />;
      label = 'British Pound';
      break;
    case 'TRY':
      content = <Turkey />;
      label = 'British Pound';
      break;
    case 'VND':
      content = <Vietnam />;
      label = 'British Pound';
      break;
    case 'XAU':
      content = <XAU />;
      label = 'British Pound';
      break;
    case 'XAG':
      content = <XAG />;
      label = 'British Pound';
      break;
    case 'SDR':
      content = <SDR />;
      label = 'British Pound';
      break;
    case 'PLN':
      content = <Poland />;
      label = 'British Pound';
      break;
    case 'CHF':
      content = <Switzerland />;
      label = 'British Pound';
      break;

    default:
      content = '';
      label = 'Unknown';
  }
  return [content];
}

export function sCurrency64(name) {
  if (!name) return ['', ''];

  let content, label;

  switch (name) {
    case 'USD':
      content = <United_states height={64} width={64} />;
      label = 'US Dollar';
      break;
    case 'EUR':
      content = <European height={64} width={64} />;
      label = 'Euro';
      break;
    case 'JPY':
      content = <Japan height={64} width={64} />;
      label = 'Japanese Yen';
      break;
    case 'SEK':
      content = <Sweden height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'GBP':
      content = <United_kingdom height={64} width={64} />;
      label = 'British Pound';
      break;

    case 'BGN':
      content = <Bulgaria height={64} width={64} />;
      label = 'British Pound';
      break;

    case 'HUF':
      content = <Hungaria height={64} width={64} />;
      label = 'British Pound';
      break;

    case 'EGP':
      content = <Egypt height={64} width={64} />;
      label = 'British Pound';
      break;

    case 'INR':
      content = <India height={64} width={64} />;
      label = 'British Pound';
      break;

    case 'HKD':
      content = <HongKong height={64} width={64} />;
      label = 'British Pound';
      break;

    case 'RUB':
      content = <Russia height={64} width={64} />;
      label = 'British Pound';
      break;

    case 'KZT':
      content = <Kazakhstan height={64} width={64} />;
      label = 'British Pound';
      break;

    case 'CNY':
      content = <China height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'KRW':
      content = <Southkorea height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'KPW':
      content = <North_korea height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'CAD':
      content = <Canada height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'AUD':
      content = <Australia height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'CZK':
      content = <Czech_republic height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'TWD':
      content = <Taiwan height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'THB':
      content = <Thailand height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'IDR':
      content = <Indoneasia height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'MYR':
      content = <Malaysia height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'SGD':
      content = <Singapore height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'AED':
      content = <United_arab_emirates_uea height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'KWD':
      content = <Kuwait height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'NZD':
      content = <New_zealand height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'DKK':
      content = <Denmark height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'UAH':
      content = <Ukraine height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'NOK':
      content = <Norway height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'NPR':
      content = <Nepal height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'ZAR':
      content = <South_africa height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'TRY':
      content = <Turkey height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'VND':
      content = <Vietnam height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'XAU':
      content = <XAU height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'XAG':
      content = <XAG height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'SDR':
      content = <SDR height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'PLN':
      content = <Poland height={64} width={64} />;
      label = 'British Pound';
      break;
    case 'CHF':
      content = <Switzerland height={64} width={64} />;
      label = 'British Pound';
      break;

    default:
      content = '';
      label = 'Unknown';
  }
  return [content];
}
export function sCurrencyName(name) {
  if (!name) return '';

  let label;
  switch (name) {
    case 'USD':
      label = 'АНУ-ын доллар';
      break;
    case 'EUR':
      label = 'Евро';
      break;
    case 'JPY':
      label = 'Японы иен';
      break;
    case 'SEK':
      label = 'Шведийн крон';
      break;
    case 'GBP':
      label = 'Английн фунт';
      break;
    case 'BGN':
      label = 'Болгарын лев';
      break;

    case 'HUF':
      label = 'Унгарын форинт';
      break;

    case 'EGP':
      label = 'Египетийн фунт';
      break;

    case 'INR':
      label = 'Энэтхэгийн рупи';
      break;

    case 'HKD':
      label = 'Хонконгийн доллар';
      break;

    case 'RUB':
      label = 'ОХУ-ын рубль';
      break;

    case 'KZT':
      label = 'Казахстаны тэнгэ';
      break;

    case 'CNY':
      label = 'БНХАУ-ын юань';
      break;
    case 'KRW':
      label = 'БНСУ-ын вон';
      break;
    case 'KPW':
      label = 'БНАСАУ-ын вон';
      break;
    case 'CAD':
      label = 'Канадын доллар';
      break;
    case 'AUD':
      label = 'Австралийн доллар';
      break;
    case 'CZK':
      label = 'Чехийн крон';
      break;
    case 'TWD':
      label = 'Тайванийн доллар';
      break;
    case 'THB':
      label = 'Тайландын бат';
      break;
    case 'IDR':
      label = 'Индонезийн рупи';
      break;
    case 'MYR':
      label = 'Малайзын ринггит';
      break;
    case 'SGD':
      label = 'Сингапурын доллар';
      break;
    case 'AED':
      label = 'АНЭУ-ын дирхам';
      break;
    case 'KWD':
      label = 'Кувейтийн динар';
      break;
    case 'NZD':
      label = 'Шинэ Зеландын доллар';
      break;
    case 'DKK':
      label = 'Данийн крон';
      break;
    case 'UAH':
      label = 'Украины гривн';
      break;
    case 'NOK':
      label = 'Норвегийн крон';
      break;
    case 'NPR':
      label = 'Непалын рупи';
      break;
    case 'ZAR':
      label = 'Өмнөд Африкийн ранд';
      break;
    case 'TRY':
      label = 'Туркийн лира';
      break;
    case 'VND':
      label = 'Вьетнамын донг';
      break;
    case 'XAU':
      label = 'Алт /унцаар/';
      break;
    case 'XAG':
      label = 'Мөнгө /унцаар/';
      break;
    case 'SDR':
      label = 'Зээлжих тусгай эрх';
      break;
    case 'PLN':
      label = 'Польшийн злот';
      break;
    case 'CHF':
      label = 'Швейцарийн франк';
      break;

    default:
      label = '';
  }
  return label;
}
export function sWeather(name) {
  if (!name) return '';

  let content;

  switch (name) {
    case 'Үүлэрхэг':
      content = <Cloudy_line_2 />;
      break;
    case 'Багавтар үүлтэй':
      content = <Sun_Cloudy_line />;
      break;
    case 'Үүлшинэ':
      content = <Cloudy_line />;
      break;
    case 'Үүл багасна':
      content = <Sun_Cloudy_line />;
      break;
    case 'Ялимгүй цас':
      content = <Snowy_line />;
      break;
    case 'Ялимгүй хур тундас':
      content = <Rainy_line />;
      break;
    case 'Бага зэргийн бороо':
      content = <Rainy_line />;
      break;
    case 'Бороо':
      content = <Drizzle_line />;
      break;
    case 'Их бороо':
      content = <Showers_line />;
      break;
    case 'Их усархаг бороо':
      content = <Canada_dollar />;
      break;
    case 'Их хур тундас':
      content = <Heavy_showers_line />;
      break;
    case 'Бага зэргийн аадар':
      content = <Heavy_showers_line />;
      break;

    case 'Аянга.Цах бага зэргийн аадар бороо':
      content = <Showers_line />;
      break;

    case 'Аадар бороо':
      content = <Hail />;
      break;

    case 'Аянга.Цах аадар бороо':
      content = <Thunderstorms />;
      break;

    case 'Усархаг аадар бороо':
      content = <Heavy_showers_line />;
      break;

    case 'Аянга.Цах усархаг аадар бороо':
      content = <Thunderstorms />;
      break;

    case 'Цас':
      content = <Snowy_line />;
      break;

    case 'Их цас':
      content = <Snowflake />;
      break;
    case 'Аадар их цас':
      content = <Snowy_line />;
      break;
    case 'Хур тундас':
      content = <Hail />;
      break;
    case 'Аадар их хур тундас':
      content = <Heavy_showers_line />;
      break;

    default:
      content = '';
  }
  return content;
}
export function sIconSet(id) {
  if (!id) return 72;

  let content;

  switch (id) {
    case 72:
      content = <RatWhite width={24} height={24} />;
      break;
    case 73:
      content = <OxWhite width={24} height={24} />;
      break;
    case 74:
      content = <TigerWhite width={24} height={24} />;
      break;
    case 75:
      content = <RabitWhite width={24} height={24} />;
      break;
    case 76:
      content = <DragonWhite width={24} height={24} />;
      break;
    case 77:
      content = <SnakeWhite width={24} height={24} />;
      break;
    case 78:
      content = <HorseWhite width={24} height={24} />;
      break;
    case 79:
      content = <GoatWhite width={24} height={24} />;
      break;
    case 80:
      content = <MonkeyWhite width={24} height={24} />;
      break;
    case 81:
      content = <RoosterWhite width={24} height={24} />;
      break;
    case 82:
      content = <DogWhite width={24} height={24} />;
      break;
    case 83:
      content = <PigWhite width={24} height={24} />;
      break;
    default:
      content = '';
  }
  return content;
}
export function getWeekdayName(dateString) {
  const date = new Date(dateString); // Convert string to Date object
  const weekdays = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];
  return weekdays[date.getDay()]; // Map index to weekday name
}
export function sShortDay(name) {
  if (!name) return '';

  let content;

  switch (name) {
    case 'Monday':
      content = 'Даваа гараг';
      break;
    case 'Tuesday':
      content = 'Мягмар гараг';
      break;
    case 'Wednesday':
      content = 'Лхагва гараг';
      break;
    case 'Thursday':
      content = 'Пүрэв гараг';
      break;
    case 'Friday':
      content = 'Баасан гараг';
      break;
    case 'Saturday':
      content = 'Бямба гараг';
      break;
    case 'Sunday':
      content = 'Ням гараг';
      break;

    default:
      content = '';
  }
  return content;
}
export function SCategory(name) {
  if (!name) return '';

  let content;

  switch (name) {
    case 'Үл хөдлөх':
      content = <Ulhudluh />;
      break;
    case 'Авна/Зарна':
      content = <FolderIcon />;
      break;
    case 'Тээврийн хэрэгсэл':
      content = <Teever />;
      break;
    case 'Ажлын байр':
      content = <Ajiliin_bair />;
      break;
    case 'Үйлчилгээ':
      content = <Uilchilgee />;
      break;
    case 'Аялал, жуулчлал':
      content = <Aylal />;
      break;
    case 'Мал амьтан, газар тариалан':
      content = <Mal />;
      break;
    default:
      content = <FolderIcon />;
  }
  return content;
}
export function SliceNameText(name, surname, height, width) {
  const surnameSliced = surname[0];
  const firstname = name[0];
  return (
    <View
      style={[
        {
          height: moderateScale(height || 48),
          width: moderateScale(width || 48),
          backgroundColor: commonColor.primary600,
          borderRadius: moderateScale(999),
        },
        styles.center,
      ]}>
      <CText
        lineHeight={20}
        fontWeight={'600'}
        type={'s14'}
        color={commonColor.white}>
        {firstname}
        {surnameSliced}
      </CText>
    </View>
  );
}
export function SlicedName(first_name, last_name) {
  if (first_name && last_name) {
    let initial = last_name.charAt(0).toUpperCase();
    let firstName = first_name.charAt(0).toUpperCase() + first_name.slice(1);
    let formattedName = `${initial}.${firstName}`;
    return formattedName;
  }
  return '';
}

// render svg and image

// service_name orj irhed bucaahdaa false bwal route bucaana true bwal icon bucaana
export function sServices(name, icon = true) {
  if (!name) return '';

  let content;
  let route;

  switch (name) {
    case 'news':
      content = <NewsIcon />;
      route = StackNav.NewsList;
      break;
    case 'health':
      content = <HealthIcon />;
      route = StackNav.SearchService;

      break;
    case 'online':
      content = <ProduceIcon />;
      route = StackNav.SearchService;

      break;
    case 'government':
      content = <GovermentIcon />;
      route = StackNav.Goverment;

      break;
    case 'tourist':
      content = <TourIcon />;
      route = StackNav.Tour;

      break;
    case 'commodity':
      content = <RawMaterialIcon />;
      route = StackNav.RawMaterialScreen;

      break;
    case 'adv':
      content = <AdIcon />;
      route = TabRoute.AdvertisingTab;

      break;
    case 'learning':
      content = <TrainingIcon />;
      route = StackNav.CourseList;

      break;
    case 'weather':
      content = <WeatherIcon />;
      route = StackNav.Weather;

      break;
    case 'loan':
      content = <ProduceIcon />;
      route = StackNav.SearchService;

      break;
    case 'order':
      content = <OrderIcon />;
      route = StackNav.SearchService;

      break;
    case 'productrate':
      content = <ProduceIcon />;
      route = StackNav.SearchService;

      break;

    case 'friend':
      content = <ProduceIcon />;
      route = StackNav.SearchService;

      break;

    case 'advice':
      content = <ProduceIcon />;
      route = StackNav.WorkScreen;

      break;

    case 'currency':
      content = <CurrencyIcon />;
      route = StackNav.CurrencyDetail;

      break;

    case 'knowledge':
      content = <ProduceIcon />;
      route = StackNav.ArticleList;

      break;

    case 'remedy':
      content = <ArticleIcon />;
      route = StackNav.SearchService;
      break;
    case 'insurance':
      content = <ProduceIcon />;
      route = StackNav.SearchService;

      break;

    case 'zurkhai':
      content = <HoroscopeIcon />;
      route = StackNav.Zurhai;

      break;
    case 'auto':
      content = <Bus />;
      route = StackNav.SearchService;

      break;
    case 'map':
      content = <MapIcon />;
      route = StackNav.SearchService;

      break;
    case 'environment':
      content = <EnvironmentIcon />;
      route = StackNav.SearchService;

      break;
    case 'desertification':
      content = <Desertification />;
      route = StackNav.SearchService;

      break;
    case 'forest':
      content = <ForestManagementIcon />;
      route = StackNav.ForestManagement;

      break;
    case 'survey':
      content = <ProduceIcon />;
      route = StackNav.Survey;

      break;
    case 'herder':
      content = <Anket />;
      route = StackNav.SearchService;

      break;
    case 'event':
      content = <Sos />;
      route = StackNav.SearchService;

      break;
    case 'livestock':
      content = <CountPetsIcon />;
      route = StackNav.LiveStock;

      break;
    case 'soil':
      content = <DefendingSoilIcon />;
      route = StackNav.SearchService;

      break;
    case 'household':
      content = <ProduceIcon />;
      route = StackNav.SearchService;

      break;
    case 'myList':
      content = <MyCreatedIcon />;
      route = StackNav.MyCreateScreen;

      break;
    case 'sos':
      content = <Sos />;
      route = StackNav.Sos;

      break;
    case 'Sos':
      content = <Sos />;
      route = StackNav.Sos;
      break;
    case 'bonus':
      content = <Bonus />;
      route = StackNav.Desertification;
      break;
    case 'malchinTV':
      content = <Malchin_tv />;
      route = StackNav.SearchService;
      break;
    case 'complaint':
      content = <Malchin_tv />;
      route = StackNav.ComplaintList;
      break;

    default:
      icon ? (content = '') : route;
      break;
  }
  return icon ? content : route;
}

export function sServicesOnHome(name, icon = true) {
  if (!name) return '';

  let content;
  let route;

  switch (name) {
    case 'news':
      content = <NewsIcon width={48} height={48} />;
      route = StackNav.SearchService;
      break;
    case 'health':
      content = <HealthIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'online':
      content = <ProduceIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'government':
      content = <GovermentIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'tourist':
      content = <TourIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'commodity':
      content = <RawMaterialIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'adv':
      content = <AdIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'learning':
      content = <TrainingIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'weather':
      content = <WeatherIcon width={48} height={48} />;
      route = StackNav.Weather;

      break;
    case 'loan':
      content = <ProduceIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'order':
      content = <OrderIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'productrate':
      content = <ProduceIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;

    case 'friend':
      content = <ProduceIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;

    case 'advice':
      content = <ProduceIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;

    case 'currency':
      content = <CurrencyIcon width={48} height={48} />;
      route = StackNav.CurrencyDetail;

      break;

    case 'knowledge':
      content = <ProduceIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;

    case 'remedy':
      content = <ArticleIcon width={48} height={48} />;
      route = StackNav.SearchService;
      break;
    case 'insurance':
      content = <ProduceIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;

    case 'zurkhai':
      content = <HoroscopeIcon width={48} height={48} />;
      route = StackNav.Zurhai;

      break;
    case 'auto':
      content = <Bus width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'map':
      content = <MapIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'environment':
      content = <EnvironmentIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'desertification':
      content = <Desertification width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'forest':
      content = <ForestManagementIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'survey':
      content = <ProduceIcon width={48} height={48} />;
      route = StackNav.Survey;

      break;
    case 'herder':
      content = <Anket width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'event':
      content = <Sos width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'livestock':
      content = <CountPetsIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'soil':
      content = <DefendingSoilIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'household':
      content = <ProduceIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'myList':
      content = <MyCreatedIcon width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'Sos':
      content = <Sos width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'bonus':
      content = <Bonus width={48} height={48} />;
      route = StackNav.SearchService;

      break;
    case 'malchinTV':
      content = <Malchin_tv width={48} height={48} />;
      route = StackNav.SearchService;

      break;

    default:
      icon ? (content = '') : route;
      break;
  }
  return icon ? content : route;
}
