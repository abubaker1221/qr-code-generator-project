let qr_input = document.querySelector("#qr_input");
let img_box = document.querySelector("#img_box");
let button = document.querySelector("#btn");
let main = document.querySelector(".main_content");

const qr_code_generator= async()=>{
    if(qr_input.value!==""){
        img_box.src = await"https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Example "+qr_input.value;
        qr_input.style.border= "1px solid grey"
        qr_input.placeholder="Enter URL";
        main.style.height= "400px";

    }else{
        qr_input.style.border="2px solid red"; 
        qr_input.placeholder="Enter Any URL";
    }
}
button.addEventListener("click",()=>{
    qr_code_generator()
})