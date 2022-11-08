

export const Actions = Object.freeze({
    SET_BILLING_AMOUNT:'SET_BILLING_AMOUNT'
})

const initialState ={ 
    billingAmount:0
}




export function billingReducer(state=initialState,action){
switch(action.type){
    case Actions.SET_BILLING_AMOUNT:

        return {...state,billingAmount:action.payload}

        default:
        return state;
}
}

export const setBillAmount = (amount) => ({type:Actions.SET_BILLING_AMOUNT,payload:amount})
