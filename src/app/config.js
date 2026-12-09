var MAIN_URL = "https://login.peoplelinx.com/newApi/"; //edit your public ip
var MAIN_LINK = "https://login.peoplelinx.com/"; //edit your public ip
// var MAIN_URL = "http://localhost/html/dev/public/newApi/"; //edit your public ip
// var MAIN_LINK = "http://localhost/html/dev/public/"; //edit your public ip
// var MAIN_URL = "https://dev.indiit.solutions/nerdwise/dev/public/newApi/"; //edit your public ip
// var MAIN_LINK = "https://dev.indiit.solutions/nerdwise/dev/public/"; //edit your public ip
// var MAIN_URL = "http://localhost/nerdwise/api/";
//var MAIN_URL_PORT = '3002/';
//var SOCKET_URL_PORT = '3001/';
export const config = {
  API_URL: MAIN_URL,
  ENC_SALT: "gd58_N9!ysS",
  errors: ["", null, undefined],
  IMAGES_URL: MAIN_LINK + "uploads",
  MAIN_LINK: MAIN_LINK,
  IMAGE_EXTENSIONS: [
    "image/png",
    "image/jpg",
    "image/jpeg",
    "image/gif",
    "image/bmp",
    "image/webp",
  ],
};

export const social_config = {
  FACEBOOK_ID: "",
};

/* export const socket_config = {
    SOCKET_URL: MAIN_URL+SOCKET_URL_PORT,
};
 */
