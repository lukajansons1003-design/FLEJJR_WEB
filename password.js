//passwords
const pwords = ["aba123", "thereal1", "1023guy", "ruta", "julijs"]

//login function
function login()
{
	const passkey = document.getElementById("passkey").value;

    if (pwords.includes(passkey)) 
	{
		window.location.href = "./correct.html";
    } 
	else 
	{
		alert("Incorrect password!");
    }
}
