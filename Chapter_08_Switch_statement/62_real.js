let response = 200
switch (response) {


    case 200:
        console.log("200 OK");
        break;
    case 400:
        console.log("frontend error")
        break;

    case 500:
        console.log("server error")
        break;

    default:
        console.log("invalid code")


}