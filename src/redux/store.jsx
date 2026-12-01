import { legacy_createStore as createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import rootReducers from "./rootReducer";
import loggerMiddleware from "./loggerMiddleware";

const store = createStore(rootReducers, applyMiddleware(thunk, loggerMiddleware));
export default store;
