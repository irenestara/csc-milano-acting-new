// NAVIGATION AND VIDEO PLAYBACK

let sezioni = ['home', 'corso', 'didattica', 'onset', 'docenti', 'iscrizioni', 'contatti'];

function mostra(id) {
    document.getElementById("video-home").pause();
    document.getElementById("video-contatti").pause();

    for (let i = 0; i < sezioni.length; i++) {
        document.getElementById(sezioni[i]).style.display = 'none';
    }

    document.getElementById(id).style.display = 'block';

    if (id == "contatti") {
        document.getElementById("video-contatti").play();
    }

    if (id == "home") {
        document.getElementById("video-home").play();
    }
}


// COOKIE FUNCTIONS

// Cookies: setCookie and getCookie from the laboratory script.js.

function setCookie(cookie_name, cookie_value, cookie_validity_in_days) {
    /* sets the 'expires' value to the value of cookie_validity_in_days from now
       it is done in milliseconds
    */

    const d = new Date();

    let now = d.getTime();

    d.setTime(now + (cookie_validity_in_days * 24 * 60 * 60 * 1000));

    let expires = "expires=" + d.toUTCString();

    document.cookie = cookie_name + "=" + cookie_value + ";" + expires + ";path=/";

    console.log("ok, I'm setting:", cookie_name, "=", cookie_value);
}


function getCookie(cname) {
    /* if the cookie named cname exists then return its value,
       else return ""
    */

    let name = cname + "=";

    // a list of cookies: ca[0] contains the first, ca[1] the second and so on
    let ca = document.cookie.split(';');

    // iterate over all cookies
    for (let i = 0; i < ca.length; i++) {

        // pick up the cookie
        let c = ca[i];

        // trim some extra space at the beginning
        while (c.charAt(0) == ' ') {
            // begin from position 1: we're chopping off the space in front
            c = c.substring(1);
        }

        // now, does the present cookie begin by name?
        if (c.indexOf(name) == 0) {

            // bingo, we found it, we return it to the caller
            return c.substring(name.length, c.length);
        }
    }

    // we couldn't find anything...
    return "";
}


// VISIT RECOGNITION

// Recognises a visit for 24 hours.

function checkCookie() {
    let visita = getCookie("csc_visita");

    if (visita != "") {
        window.alert("Welcome back!");
    } else {
        document.getElementById("cookie").style.display = "block";
    }
}


// COOKIE BANNER RESPONSE

function rispostaVisita(risposta) {
    document.getElementById("cookie").style.display = "none";

    setCookie("csc_visita", risposta, 1);

    if (risposta == "yes") {
        window.alert("Welcome!");
    } else {
        window.alert("Welcome back!");
    }
}


// APPLICATION FORM

function inviaCandidatura() {
    alert("This is a demonstration form. No application has been submitted.");
}
