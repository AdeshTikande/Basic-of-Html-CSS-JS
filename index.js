// // // console.log("JavaScript file linked successfully!");
// // // {
// // //     var a=10;
// // //     let b="adesh";
// // //     console.log(a,b);
// // //     b=20;
// // //     console.log(b);

// // // }

// // // var a="adesh";
// // // var b=1234;
// // // var c=true;
// // // var d=[1,2,3,4,5];
// // // var e=1.2;
// // // var f={name:"adesh",age:20};
// // // console.log(typeof b);
// // // console.log(typeof c);
// // // console.log(typeof d);
// // // console.log(typeof e);
// // // console.log(typeof a);
// // // console.log(typeof f);

// // let x=11;
// // document.write(x);
// // document.write(x+5);
// // function f1()
// // {
// //     alert("Button clicked");
// // }
// function f1()
// {
// document.getElementById("b1").innerHTML=Date();
// }
// function f2()
// {
//     document.getElementById("b1").innerHTML="";
// }   
function menu (op) {
  var a = Number(document.getElementById("a1").value);
  var b = Number(document.getElementById("b1").value);
  var d=document.getElementById("d");


  switch (op) {
    case '+':
      document.getElementById("Result").value=a+b;
      break;

    case '-':
      document.getElementById("Result").value=a-b;
      break;

    case '*':
        document.getElementById("Result").value=a*b;
      break;

    case '/':
      document.getElementById("Result").value= b !== 0 ? a / b : d=("Cannot divide by 0");
      break;

    default:
      document.getElementById("Result").value="Invalid Operator";
  }


}
