const suma = (a,b)=>{
    return a + b;
}

const resta = (a,b)=>{
    return a-b;
}

//dos sistemas de modulos
//objeto module notacion de punto export
module.exports = {
    //objeto de notacion literal
    /* suma:suma,
    resta:resta */
    suma,
    resta
}