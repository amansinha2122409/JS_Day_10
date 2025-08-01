//Function
//Regular function
function func()
{
    console.log("regular function");
}
func()

//Arrow function
const a= () => {
    alert("arrow function") 
}
a()

//function expression

const b = function()
{
    document.write("hello world")
}

b()

//Function with parameter but no return
function fun(name)
{
    console.log("function",name);
}

fun(9)

////Function with parameter & return
 function fun(name)
{
   return console.log("function",name);
}

fun("Aman")

 function fun(name, lname, age)
{
   return console.log(name+lname+" is "+age+" old");
}
fun("aman"," sinha",22)