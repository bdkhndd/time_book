import {combineReducers} from 'redux';
import theme from './theme';
import profile from './profile';
console.log(combineReducers);
const rootReducer = combineReducers({
  theme,
  profile,
});

export default rootReducer;
