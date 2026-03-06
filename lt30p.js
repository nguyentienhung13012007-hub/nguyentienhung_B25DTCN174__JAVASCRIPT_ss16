// truy xuất
let listInput = document.getElementsByTagName("input");
let listButton = document.getElementsByTagName("button");

// nút submit
let submit = document.getElementById("submit");

// sự kiện click
submit.addEventListener("click", handleAddTodo);

// sự kiện enter
submit.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        handleAddTodo();
    }
});

// hàm xử lý
const handleAddTodo = () => {
    displayList();
}

// lấy dữ liệu
const displayList = () => {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let again = document.getElementById("again").value;

    let user = {
        Email: email,
        Password: password,
        rePassword: again,
    }

    console.log(user);
};