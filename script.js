const allUsers = JSON.parse(localStorage.getItem('myUsers')) || []

const submitInfo = () => {
    const firstName = document.getElementById('first_name').value;    
    const lastName = document.getElementById('last_name').value;    
    const mail = (document.getElementById('email').value).toLowerCase();    
    const password = document.getElementById('pass_word').value;  
    
    if(firstName.trim()=== '' || lastName.trim()==='' || mail.trim()=== '' || password.trim()==='') {
        alert("Kindly fill in all inputs")
    } else {
        const userObj = { firstName, lastName, mail, password}
        // console.log(userObj);
        const found = allUsers.find(user=>user.mail===mail)
        console.log(found);
        if(found) {
            alert('user already exist')
        } else {
          allUsers.push(userObj)
          localStorage.setItem('myUsers', JSON.stringify(allUsers))  
        //   console.log(window.location.href)
            btn.innerHTML = `</button>
                             <button class="btn btn-#212529" type="button" disabled>
                             <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
                             <span role="status">Loading...</span>
                             </button>`
        
                setTimeout(() => {
                    window.location.href = 'sign-in.html'
                }, 1500);



        }
        
        
    }
}

// console.log(window);
// console.log(document);
