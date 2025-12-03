
const varivel = document.getElementById("btn");

    varivel.addEventListener("click", function(){

        let mensagem = document.getElementById("bnt").value;

        Swal.fire({
             title: mensagem,
            confirmButtonText: "Ok" ,
            icon: "success",
        });     
    });