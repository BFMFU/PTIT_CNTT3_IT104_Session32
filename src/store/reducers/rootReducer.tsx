import { combineReducers } from "redux";
import { reducerCounter } from "./reducerCouter";
import { reducerUser } from "./reducerUser";
import { reducerProfile } from "./reducerProfile";
import { reducerNumber } from "./reducerNumber";
import { reducerString } from "./reducerString";
import { reducerTheme } from "./reducerBackground";
import { reducerAccount } from "./reducerAccount";
import { reducerAuth } from "./reducerAuth";
export const rootReducer=combineReducers({
    counter:reducerCounter,
    users:reducerUser,
    profiles:reducerProfile,
    number:reducerNumber,
    company:reducerString,
    theme:reducerTheme,
    account:reducerAccount,
    auth:reducerAuth
})