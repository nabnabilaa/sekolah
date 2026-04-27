import fs from 'fs';
import pdf from 'pdf-parse/lib/pdf-parse.js';

const dataBuffer = fs.readFileSync('c:/laragon/www/sekolah/arti logo SDN Sumber Kejayan 03.pdf');
pdf(dataBuffer).then(function (data) {
    console.log("PDF_TEXT_START");
    console.log(data.text);
    console.log("PDF_TEXT_END");
}).catch(console.error);
