// LOCAL
var host = window.location.host;
console.log("host: " + host);
var baseurl = "http://" + host + "/index.php/";
var linksitioweb = "http://" + host + "/aso-web-4/public/";

var baseurlalt = "http://" + host + "/aso-web-4/public/index.php/";
var linksitiowebalt = "http://" + host + "/aso-web-4/public/";

// PRODUCCION
/*var protocol = window.location.protocol; // "http:" o "https:"
var host = window.location.host;         // "192.168.2.24:9000" o "pedidos.asoportuguesa.net:8443"
var origin = window.location.origin;     // "http://192.168.2.24:9000"

var baseurl = origin + "/index.php/";
var linksitioweb = origin + "/";

var baseurlalt = origin + "/index.php/";
var linksitiowebalt = origin + "/";*/