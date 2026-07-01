const allUsers = JSON.parse(localStorage.getItem('myUsers'))

const submitInfo = () => {
    const mail = (document.getElementById('email').value).toLowerCase();    
    const password = document.getElementById('pass_word').value;  
    
    if(mail.trim()=== '' || password.trim()==='') {
        alert("Kindly fill in all inputs")
    } else {
        const found = allUsers.find(user=>user.mail===mail && user.password===password)
        console.log(found);
        if(found) {
            btn.innerHTML = `</button>
                             <button class="btn btn-black w-100" type="button" disabled>
                             <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
                             <span role="status">Loading...</span>
                             </button>`
        
                setTimeout(() => {
                    localStorage.setItem('signedInUser', JSON.stringify(found))
                    window.location.href = 'dashboard.html'
                }, 1500);

            } else {
            alert('user not found!')
        }
    }
}

// console.log(window);
// console.log(document);
