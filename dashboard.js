function fetchInfo() {
    if(!localStorage.signedInUser) {
        window.location.href = 'sign-in.html'
    }
}

const gottenUser = JSON.parse(localStorage.getItem('signedInUser'))
console.log(gottenUser);


show.innerHTML = `
<h1>Welcome ${gottenUser.firstName}</h1>
<p>Ypur email is ${gottenUser.mail}</p>`

const signOut = () => {
    localStorage.removeItem('signedInUser')
    setTimeout(() => {
        window.location.href = 'sign-in.html'
    }, 1000);
}
