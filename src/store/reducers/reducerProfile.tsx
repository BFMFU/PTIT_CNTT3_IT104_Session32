type Action={
    type:string,
    payload?:any,
}
const initialState={
    profiles:[
        {
            id:1,
            name:"Nguyên Văn Nam",
            gender:"Nam",
            dob:"20/03/2022",
            address:"Thanh Xuân, Hà Nội"
        },
        {
            id:2,
            name:"Nguyễn Thị B",
            gender:"Nữ",
            dob:"19/03/2022",
            address:"Thanh Xuân, Hà Nội"
        }
    ]
}
export const reducerProfile=(state=initialState, action:Action)=>{
    switch (action.type) {
        case "ADD":
            
            return state;
    
        default:
            return state;   
    }
}