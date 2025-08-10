const express = require('express');
const path = require('path');

const app = express(); // Crear una instancia de la aplicacion express

const PORT = 3000; 

//Configurar express para que procese los datos del formulario en formato url

app.use(express.urlencoded({extended : true})); //middleware que permite a expres entendder datos enviados

//definir la ruta para servir el archivo html

app.get('/',(req,res) => {
    //envia el formulariohtml al cliente
    res.sendFile(path.join(__dirname, 'formulario.html'))
});

//define la ruta para procesar el envio del formulario

app.post('/submit', (req, res) => {
    //accede a los datos enviados en el formulario 
    const datosFormulario = req.body;
    console.log("datos recibidos exitosamente", datosFormulario);
    res.end("formulario enviado correctamente");
});

app.listen(PORT, () => {
    console.log(`servidor funcionando en http://localhost:${PORT}`);
});