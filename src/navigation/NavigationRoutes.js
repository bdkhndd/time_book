// Tab Routes
import HomeTab from '../container/tabbar/home/HomeTab';
import ServiceTab from '../container/tabbar/service/ServiceTab';
import AdvertisingTab from '../container/tabbar/advertise/AdvertisingTab';
import PostTab from '../container/tabbar/post/PostTab';

import ProfileTab from '../container/tabbar/profile/ProfileTab';
import FriendTab from '../container/tabbar/friend/FriendTab';

// // Screens Route
import Splash from '../container/Splash';
import TabBar from '../navigation/type/TabBarNavigation';
import Details from '../container/tabbar/post/Details';
import CurrencyDetail from '../container/tabbar/home/CurrencyDetail';
import Contact from '../container/tabbar/profile/Contact';
import InviteFriend from '../container/tabbar/profile/InviteFriend';
import Login from '../container/auth/Login';
import RepeatPassword from '../container/auth/repeat-password';
import ResetPassword from '../container/auth/reset-password';
import CheckPin from '../container/auth/check-pin';
import ConfirmOtp from '../container/auth/confirm-otp';
import Register from '../container/auth/Register';

import Notification from '../container/tabbar/Notification';
import SearchScreen from '../container/tabbar/search-screen';
import NotificationDetail from '../container/tabbar/NotificationDetail';
import EnterInfo from '../container/auth/EnterInfo';
import EventListAll from '../container/tabbar/event/event';
import EventDetail from '../container/tabbar/event/event_detial';
import NewsDetail from '../container/tabbar/news/news-detail';
import Zurhai from '../container/tabbar/service/zurhai';
import Weather from '../container/tabbar/service/Weather';
import Survey from '../container/tabbar/service/Survey';
import Vote from '../container/tabbar/service/vote-survey';
import SearchService from '../container/tabbar/service/SearchService';
import CategoryList from '../container/tabbar/advertise/Category-list';
import AdsDetail from '../container/tabbar/advertise/ads-detail';
import NewsList from '../container/tabbar/news/news-list';
import CourseDetail from '../container/tabbar/course/index';
import CourseList from '../container/tabbar/course/course-list';
import ArticleList from '../container/tabbar/list/article-screen';
import ArticleDetail from '../container/tabbar/list/article-detail';
import AdviceDetail from '../container/tabbar/advice/detail';
import WorkScreen from '../container/tabbar/work/index';
import WorkDetail from '../container/tabbar/work/detail';
import RawMaterialScreen from '../container/tabbar/service/raw-material';
import Terms from '../container/tabbar/profile/Terms';
import OurCompany from '../container/tabbar/profile/our-company';
import Dan from '../container/tabbar/dan';
import Sos from '../container/tabbar/service/Sos';
import Tour from '../container/tabbar/service/tour/Tour';
import CreateTour from '../container/tabbar/service/tour/create-tour';
import TourDetail from '../container/tabbar/service/tour/detail';
import Goverment from '../container/tabbar/service/goverment-service/goverment';
import GovermentServiceScreen from '../container/tabbar/service/goverment-service/goverment-service-screen';
import GovermentDetail from '../container/tabbar/service/goverment-service/detail';
import LiveStock from '../container/tabbar/service/livestock';
import CreateLiveStock from '../container/tabbar/service/livestock/create-livestock';
import SelectBreed from '../container/tabbar/service/livestock/select-breed';
import SelectSex from '../container/tabbar/service/livestock/select-sex';
import RegisterLiveStock from '../container/tabbar/service/livestock/register-livestock';
import Desertification from '../container/tabbar/service/bonus';
import NoosScreen from '../container/tabbar/service/bonus/Noos';
import ArisScreen from '../container/tabbar/service/bonus/Aris-screen';
import ForestManagement from '../container/tabbar/service/forest-management';
import EcologyChild from '../container/tabbar/service/forest-management/child-screen';
import PrivateInfo from '../container/tabbar/profile/custom/private-info';
import ComplaintList from '../container/tabbar/service/complaint';
import ComplaintDetail from '../container/tabbar/service/complaint/detail';
import MyCreateScreen from '../container/tabbar/service/my-create';
import EcologyScreen from '../container/tabbar/service/ecology';

export const TabRoute = {
  HomeTab,
  ServiceTab,
  AdvertisingTab,
  PostTab,
  FriendTab,
  ProfileTab,
};

export const StackRoute = {
  Zurhai,
  EventDetail,
  Register,
  EventListAll,
  Splash,
  ConfirmOtp,
  Vote,
  Notification,
  Login,
  TabBar,
  Details,
  NewsDetail,
  Terms,
  Contact,
  CurrencyDetail,
  InviteFriend,
  NotificationDetail,
  EnterInfo,
  SearchScreen,
  SearchService,
  Weather,
  Survey,
  CategoryList,
  AdsDetail,
  NewsList,
  CourseDetail,
  CourseList,
  ArticleList,
  ArticleDetail,
  AdviceDetail,
  ResetPassword,
  WorkScreen,
  CheckPin,
  RepeatPassword,
  WorkDetail,
  RawMaterialScreen,
  OurCompany,
  Dan,
  Sos,
  Tour,
  CreateTour,
  TourDetail,
  Goverment,
  GovermentServiceScreen,
  GovermentDetail,
  LiveStock,
  CreateLiveStock,
  SelectBreed,
  SelectSex,
  RegisterLiveStock,
  Desertification,
  NoosScreen,
  ArisScreen,
  ForestManagement,
  EcologyChild,
  PrivateInfo,
  ComplaintList,
  ComplaintDetail,
  MyCreateScreen,
  EcologyScreen,
};
