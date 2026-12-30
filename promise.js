const multiplication=(num1,num2) =>{
    return new Promise((resolve,reject) =>{
        setTimeout(()=>{
            if(num1<0 || num2<0){
                return reject("ONlY positive num")
            }
            resolve(num1*num2);
        },1000)
    })

    
}

multiplication(5,3)
    .then((product)=>{
        console.log("product is :",product);
        
    })
    .catch((error)=>{
        console.log(error);
    })


    multiplication(5, -3)
    .then((product) => {
        console.log("The product is:", product);
    })
    .catch((error) => {
        console.log(error);
    });