type Action= {
    type:string;
    payload?:number
}

const initialState={
    counter:0
}
export const reducerCounter = (state=initialState, action:Action)=>{
    switch(action.type){
        case "INCREASE" :
            if(action.payload){
                return {...state,counter:state.counter+action.payload};
            } else{
                return {...state,counter:state.counter+1};
            }
        case "DECREASE":
            return {...state,counter:state.counter-1};
        default:
            return state;
    }
}