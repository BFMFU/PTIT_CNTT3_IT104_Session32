type Action= {
    type:string;
    payload?:number
}

const initialState={
    numbers:[],
}
export const reducerNumber = (state=initialState, action:Action)=>{
    switch(action.type){
        case "ADD NUMBER" :
            state=initialState;
            for(let i=1;i<4;i++){
                const random:number=Math.floor(Math.random()*100);
                state={...state,numbers:[...state.numbers, random ]}
            }
            return state;
        default:
            return state;
    }
}