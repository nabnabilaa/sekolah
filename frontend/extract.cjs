const fs = require('fs');
const pdf = require('pdf-parse');

const dataBuffer = fs.readFileSync('c:/laragon/www/sekolah/arti logo SDN Sumber Kejayan 03.pdf');
pdf(dataBuffer).then(function (data) {
    console.log("PDF_TEXT_START");
    console.log(data.text);
    console.log("PDF_TEXT_END");
}).catch(console.error);
