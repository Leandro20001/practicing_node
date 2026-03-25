import fs from "fs";

//é obrigatório passar a propieadade "error" se não, não será feita a execução corretamente
//também é necessário passar a formatação do aruqivo (utf-8), se não le em binário.
// lê o arquivo
const file = fs.readFileSync('./people.json', 'utf-8');
// transforma em objeto JS
const data = JSON.parse(file);

// percorre e mostra os nomes
for (let i = 0; i < data.length; i++) {
    console.log(data[i].name.first + " "+ data[i].name.last +", " +data[i].dob.age +" anos.");
}