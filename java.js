function mascara_cep() {
    var cep_formatado = document.getElementById("cep").value
    if (cep_formatado[2] != ".") {
        if (cep_formatado[2] != undefined) {
            document.getElementById("cep").value = cep_formatado.slice(0, 2) + "." + cep_formatado[2];
        }
    }

    if (cep_formatado[6] != "-") {
        if (cep_formatado[6] != undefined) {
            document.getElementById("cep").value = cep_formatado.slice(0, 6) + "-" + cep_formatado[6]
        }
    }

}

function mascara_telefone() {

    var tel = document.getElementById("telefone").value
    console.log(tel)
    tel = tel.slice(0, 14)
    console.log(tel)
    document.getElementById("telefone").value = tel
    tel = document.getElementById("telefone").value.slice(0, 10)
    console.log(tel)

    var tel_formatado = document.getElementById("telefone").value
    if (tel_formatado[0] != "(") {
        if (tel_formatado[0] != undefined) {
            document.getElementById("telefone").value = "(" + tel_formatado[0];
        }
    }

    if (tel_formatado[3] != ")") {
        if (tel_formatado[3] != undefined) {
            document.getElementById("telefone").value = tel_formatado.slice(0, 3) + ")" + tel_formatado[3]
        }
    }

    if (tel_formatado[9] != "-") {
        if (tel_formatado[9] != undefined) {
            document.getElementById("telefone").value = tel_formatado.slice(0, 9) + "-" + tel_formatado[9]
        }
    }
}

document.getElementById('cpf').addEventListener('input', function (e) {
    var value = e.target.value;
    var cpfPattern = value.replace(/\D/g, '')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1-$2')
        .replace(/(-\d{2})\d+?$/, '$1');
    e.target.value = cpfPattern;
});

function mascara_codigo() {
    let codigo = document.getElementById("codigo").value
    if (codigo[2] != "_") {
        if (codigo[2] != undefined) {
            document.getElementById("codigo").value = codigo.slice(0, 2) + "_" + codigo[2]
        }
    }
    if (codigo[5] != "/") {
        if (codigo[5] != undefined)
            document.getElementById("codigo").value = codigo.slice(0, 5) + "/" + codigo[5]
    }
    if (codigo[6] != "/") {
        if (codigo[6] != undefined) {
            document.getElementById("codigo").value = codigo.slice(0, 6) + "/" + codigo[6]
        }
    }
    if (codigo[10] != "-") {
        if (codigo[10] != undefined) {
            document.getElementById("codigo").value = codigo.slice(0, 10) + "-" + codigo[10]
        }
    }
    if (codigo[14] != ".") {
        if (codigo[14] != undefined) {
            document.getElementById("codigo").value = codigo.slice(0, 14) + "." + codigo[14]
        }
    }
    if (codigo[15] != "9") {
        if (codigo[15] != undefined) {
            document.getElementById("codigo").value = codigo.slice(0, 15) + "9" + codigo[15]
        }
    }
    if (codigo[16] != ".") {
        if (codigo[16] != undefined) {
            document.getElementById("codigo").value = codigo.slice(0, 16) + "." + codigo[16]
        }
    }
}