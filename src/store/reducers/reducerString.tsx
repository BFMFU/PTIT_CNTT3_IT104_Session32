type Action = {
    type: string;
};

const initialState = {
    company: "Rikkei Academy"
};

export const reducerString = (state = initialState, action: Action) => {
    switch (action.type) {
        case "CHANGE":
            return {
                ...state,
                company: "RikkeiSoft"
            };
        default:
            return state;
    }
};
