type AuthAction = {
  type: "LOGIN";
  payload: { email: string };
};

interface AuthState {
  isLoggedIn: boolean;
  email: string;
}

const initialState: AuthState = {
  isLoggedIn: false,
  email: "",
};

export const reducerAuth = (state = initialState, action: AuthAction) => {
  switch (action.type) {
    case "LOGIN":
      return {
        isLoggedIn: true,
        email: action.payload.email,
      };
    default:
      return state;
  }
};
