// truy xuất
let listInput=document.getElementsByTagName("input");
let listButton=document.getElementsByTagName("button");
// lắng nghe sự kiện
let submit=document.getElementById("submit");
submit.addEventListener("click",handleAddTodo);
let inputElement = document.getElementById("submit");

inputElement.c("keydown", (e) => {

    if (e.key === "Enter") {
        handleAddTodo();
    }

});
// thu thập dữ liệu
const displayList=()=>{
    let inputElement=document.getElementById("email");
    let email=inputElement.value;
    let inputElementPW=document.getElementById("password");
    let password=inputElementPW.value;
    let inputElementAgain=document.getElementById("again");
    let again=inputElementAgain.value;
let user={
    Email:email,
    Password:password,
    rePassword:again,
}
console.log(user);

}