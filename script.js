var users = []
counter = 0

const save = document.getElementById("save")
const tbody = document.getElementById('tbody') 

save.addEventListener("click", function(){
    userNames = document.getElementById('userNames')
    userLast= document.getElementById('userLast')
    userEmail= document.getElementById('userMail')
    
    if(userNames.value != "" && userLast.value != "" && userMail.value != ""){
        userNames.classList.add("is-valid")
        userNames.classList.remove('is-invalid')
        
        userLast.classList.add('is-valid')
        userLast.classList.remove('is-invalid')

        userMail.classList.add('is-valid')
        userMail.classList.remove('is-invalid')
        
        new_user = {
            userId: counter++,
            userNames: userNames.value,
            userLast: userLast.value,
            userMail: userMail.value
        }
    
        users.push(new_user)
        
        tbody.innerHTML = "";
        
        users.forEach(user =>{
            row =   `<tr>
                        <td>${user.userId}</td>
                        <td>${user.userNames}</td>
                        <td>${user.userLast}</td>
                        <td>${user.userMail}</td>
                        <td>
                            <a href="#" class="btn btn-sm btn-info">Detalles</a>
                            <a href="#" class="btn btn-sm btn-warning">Editar</a>
                            <a href="#" class="btn btn-sm btn-danger">Eliminar</a>
                        </td>
                    </tr>`
                    tbody.innerHTML += row
    
        })

    } else {
        userNames.classList.add('is-invalid')
        userNames.classList.remove('is-valid')

        userLast.classList.add('is-invalid')
        userLast.classList.remove('is-valid')

        userMail.classList.add('is-invalid')
        userMail.classList.remove('is-valid')

        alert('Faltan campos por completar')
    }

})
