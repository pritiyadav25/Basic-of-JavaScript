const obj={
    name:`priti`,
    roll_no: 5,
    email:`py@gmail.com`,

}
// console.log(obj)
// console.log(typeof obj)
// console.log(obj.email)
//obj.aadhar=4567890;
// console.log(obj)
// obj.name="rohit"
// console.log(obj)
// delete obj.name;
// console.log(obj)

// for(let keys in obj){
//     console.log(keys,obj[keys])
// }
    //  const obj2={
    //     Name:"priti",
    //     Age:23,
    //     City:"lucknow"


    //  }
     //console.log(obj2)
    //  for(let keys of Object.keys(obj2)){
    //     console.log(keys)
    //  }


    // for(let keys of Object.values(obj2)){
    //     console.log(keys)
    // }
    //for(let keys of Object.entries(obj2)){
    //}

       // console.log(Object.entries(obj2))



       const obj2={
        Name:"priti",
        Age:23,
        City:"lucknow",
        greeting: function(){
            console.log("hello this is priti")
            //if this function return somthing than i have to hold that values in an variable while calling it so
            return 40;
        }


     }
      const va=obj2.greeting()
      console.log(va)
