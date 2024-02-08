import { combineReducers } from 'redux';
import menu from './menu';
import auth from './auth';
import notifications from './notifications';

// ==============================|| COMBINE REDUCERS ||============================== //

const reducers = combineReducers({ menu, auth, notifications });

export default reducers;
