type AccountAction = {
  type: "REGISTER";
  payload: {
    email: string;
    password: string;
  };
};
interface AccountState {
  email: string;
  password: string;
}

const initialState: AccountState = {
  email: "",
  password: "",
};

export const reducerAccount = (state = initialState, action: AccountAction) => {
  switch (action.type) {
    case "REGISTER":
      return {
        ...state,
        email: action.payload.email,
        password: action.payload.password,
      };
    default:
      return state;
  }
};
