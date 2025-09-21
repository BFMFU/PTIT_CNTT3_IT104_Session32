type ThemeAction = {
  type: 'TOGGLE_THEME';
};

interface ThemeState {
  darkMode: boolean;
}

const initialState: ThemeState = {
  darkMode: false, 
};

export const reducerTheme = (
  state = initialState,
  action: ThemeAction
): ThemeState => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return {
        ...state,
        darkMode: !state.darkMode,
      };
    default:
      return state;
  }
};
