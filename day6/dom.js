// const newelement=document.createElement("demo1")
// newelement.textContent="this is priti"
// newelement.id="newid"
// //select
// const element=document.getElementById("demo1")
// element.after(newelement)

// const list=document.createElement("li")
// list.textContent="milk"
// const list2=document.createElement("li")
// list2.textContent="cake"
// const list3=document.createElement("li")
// list3.textContent="fruits"
// const unorderlist=document.getElementById("listing")
// unorderlist.append(list);
// unorderlist.append(list2);
// unorderlist.append(list3);

//using loop we can perform like this 

// const arr=["millk","halwa","paneer","fruits"]
//  const ul=document.getElementById("listing")
//  for(let food of arr){
//     const list=document.createElement("li")
//     list.textContent=food;
//     ul.append(list)
//  }


// const parent=document.getElementById("parent")
// for(let child of parent.children){
//    child.addEventListener('click',()=>{
//       child.textContent="i am clicked";
//    })
// }


//BUGGLING

const grandparent=document.getElementById("grandparent")
 grandparent.addEventListener('click',(e)=>{
   console.log(e.target)


   //console.log("grandparent is clicked")
 },true)


//  const parent=document.getElementById("parent")
//  parent.addEventListener('click',()=>{
//    console.log("parent is clicked")
//  },true)


//  const child=document.getElementById("child")
//  child.addEventListener('click',()=>{
//    console.log("child is clicked")
//  },true)