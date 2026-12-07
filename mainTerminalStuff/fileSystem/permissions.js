

export function convertPerms(perms){
    const chars = [...perms];
    let permissions = "";
    let i = 0; 
    
    if (chars.length > 3 ) {
        return false;
    }
    if (chars.length < 3 ) {
        return false;
    }
    while (i<chars.length){

        if (chars[i] < "0" || chars[i] > "7") {
            return false;
        }

        if (chars[i] === "0"){
            permissions+="---";
        }
        if (chars[i] === "1"){
            permissions+="--x";
        }
        if (chars[i] === "2"){
            permissions+="-w-";
        }
        if (chars[i] === "3"){
            permissions+="-wx";
        }
        if (chars[i] === "4"){
            permissions+="r--";
        }
        if (chars[i] === "5"){
            permissions+="r-x";
        }
        if (chars[i] === "6"){
            permissions+="rw-";
        }
        if (chars[i] === "7"){
            permissions+="rwx";
        }
        if (chars[i] === "8"){
            return false;
        }
        if (chars[i] === "9"){
            return false;
        } 
        i++;    
    }
    return permissions;  
}

//ayyy love a good super chill for loop (aka something basic I don't have to pay attention when makingggggg)
//looking at it now there was probs def a better way to do it but like... its fine, it works


export function checkPerms(position, user, action){

    if (!position || !position.metadata || !user) {
    return false;
    }

    const owner = position.metadata.owner;
    const group = position.metadata.group;
    const perms = position.metadata.permissions;


    if (user.name === owner) {      
        if (action === "read") {

            if ((perms[0] & 4) !== 0) {
                return true;
            }
        }

        if (action === "write") {
            if ((perms[0] & 2) !== 0) {
                return true;
            }
        }

        if (action === "execute") {
            if ((perms[0] & 1) !== 0) {
                return true;
            }
        }

        return false;
    }

    if (user.groups.includes(group)) {

        if (action === "read") {

            if ((perms[1] & 4) !== 0) {
                return true;
            }
        }

        if (action === "write") {
            if ((perms[1] & 2) !== 0) {
                return true;
            }
        }

        if (action === "execute") {
            if ((perms[1] & 1) !== 0) {
                return true;
            }
        }

        return false;

    } else {
        if (action === "read") {

            if ((perms[2] & 4) !== 0) {
                return true;
            }
        }

        if (action === "write") {
            if ((perms[2] & 2) !== 0) {
                return true;
            }
        }

        if (action === "execute") {
            if ((perms[2] & 1) !== 0) {
                return true;
            }
        }

        return false;
        
    }

    
}

// a week later... that took so much longer than it should have, I have lost all knowledge 
// should I clean it yes, am I gonna hell no


