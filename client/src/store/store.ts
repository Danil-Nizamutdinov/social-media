import { combineReducers, configureStore } from "@reduxjs/toolkit";
import toggleReducer from "./reducers/toggleSlice";
import userReducer from "./reducers/userSlice";
import contactReducer from "./reducers/contactSlice";
import videoApi from "src/services/videoService";
import channelApi from "src/services/channelService";
import chatApi from "src/services/chatService";
import reactionApi from "src/services/reactionService";
import contactApi from "src/services/contactService";
import userApi from "src/services/userService";

const rootReducer = combineReducers({
  [videoApi.reducerPath]: videoApi.reducer,
  [channelApi.reducerPath]: channelApi.reducer,
  [chatApi.reducerPath]: chatApi.reducer,
  [reactionApi.reducerPath]: reactionApi.reducer,
  [contactApi.reducerPath]: contactApi.reducer,
  [userApi.reducerPath]: userApi.reducer,
  toggleReducer,
  userReducer,
  contactReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      videoApi.middleware,
      channelApi.middleware,
      chatApi.middleware,
      reactionApi.middleware,
      contactApi.middleware,
      userApi.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
