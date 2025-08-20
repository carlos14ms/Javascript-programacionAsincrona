//CALLBACKS
function sumarNumeros(a, b, callback) {
    setTimeout(function () {
        if (typeof a != 'number' || typeof b != 'number') {
            return callback(new Error('algun  argumento no es un numero'));
        }
        callback(null, a + b);
    }, 1000);
}

sumarNumeros('1', 2, function (error, resultado) {
    if (error) {
        console.error(error);
    } else { console.log(resultado) }
})


//PROMESAS
function sumarNumeros2(a, b) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            if (typeof a != 'number' || typeof b != 'number') {
                reject(new Error('algun  argumento no es un numero'));
            } else {
                resolve(a + b);
            }
        }, 1000)
    })
}
sumarNumeros2(1, 2).then(function (resultado) {
    console.log(resultado)

}).catch(function (error) {

    console.log(error);
})

//ASYNC AWAIT
async function sumarNumeros3(a, b) {
    if (typeof a != 'number' || typeof b != 'number') {
        throw new Error('algun  argumento no es un numero');
    }
    return a + b;
}
async function manejarErrores() {
    try {
        let resultado = await sumarNumeros3(2, 3);
        console.log(resultado)
    } catch (error) {
        console.error(error.message);
    }
}

manejarErrores();