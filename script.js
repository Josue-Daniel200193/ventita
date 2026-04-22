

   //Inicio
   //Declaracion de variable 
   let plato;
   let cant;
   let precio;
   let subtotal;
   let totalGeneral = 0;
   

    function realizarPedido(){
        //Entrada de dato

        plato = document.getElementById("idPlatos").value;
        cant = parseInt(document.getElementById("idCantidad").value);

        // restriccion
                // 🔥 VALIDACIONES (AQUÍ VA)
        if(plato === "" || plato === null){
            alert("Seleccione un plato");
            return; // ❌ detiene todo
        }

        if(isNaN(cant) || cant <= 0){
            alert("Ingrese una cantidad válida");
            return; // ❌ detiene todo
        }
            
        
        precio = getPedido();

        subtotal = getSubTotal()
        totalGeneral = calcularTotal();
        //Procesamiento

        //Salida
        resultado();

            // 🔥 LIMPIAR FORMULARIO (AQUÍ VA)
        document.getElementById("idPlatos").value = "";
        document.getElementById("idCantidad").value = 0;

        //Fin


        
    }
   
   

   function getPedido(){

        switch(plato){

            case "Ceviche Clásico":
                return 11.00;
                break;
            case "Ceviche Especial":
                return 16.00;
                break;
            case "Leche Sopita":
                return 15.00;
                break;
            case "Leche Especial":
                return 18.00;
                break;
            default:
                return 0.00;
                break;
        }
    
   }

   function getSubTotal(){
    return precio * cant;
   }


   function calcularTotal(){
    return totalGeneral += subtotal;
   }

   //Resultado

    function resultado(){

        let txt = document.getElementById("resultado");
        txt.value += 
            "\n             PEDIDO:" + "\n" + 
            "-----------------------------" + "\n" +
            "Plato: '" + plato + "'" + "\n" +
            "Precio: S/." + precio.toFixed(2) + "\n" +
            "Cantidad: " + cant + "\n" + 
            "Subtotal: S/." + subtotal.toFixed(2) + "\n" +
                
            "-----------------------------" + "\n" + 
            "TOTAL: S/." + totalGeneral + "\n" + 
            "-----------------------------\n\n";


        // 🔥 Ajustar altura automáticamente
        txt.style.height = "auto";
        txt.style.height = txt.scrollHeight + "px";

    
        // 🔥 SCROLL DE TODA LA PÁGINA
        window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
        });
    }

    function borrarTodo(){

        if(confirm("¿Seguro que deseas borrar todo?")){
            
            let txt = document.getElementById("resultado");
            txt.value = "";
            txt.style.height = "70px";
            
            totalGeneral = 0;
            
            document.getElementById("idPlatos").value = "";
            document.getElementById("idCantidad").value = 0;
        } else {
        console.log("Cancelado ❌");
        // o puedes mostrar mensaje en pantalla
    }
    
}

