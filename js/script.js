const ap1= Vue.createApp({
     data(){
        return {
            titulo: 'Prácticas de Vue ',
            nombre: 'Natalia Sanchez.', 
            subtitulo: 'Manejo de Eventos'    
        }
    
    }
});
const ap2=Vue.createApp({
    data(){
      return{
        nombre:'Anahi Torres',
        mensaje: new Date().toLocaleString(),
        contador:0,

      }
    }
});
const ap3=Vue.createApp({
    data(){
      return{
       newname:'',
       newcantidad:'',
       newprecio:'',
       inventarioTotal: 0,
  cosas:[{id:1, nombre:"Mashle1", cantidad:5, precio:109},
         {id:2, nombre:"DemonSlayer", cantidad:12, precio:129}
             ]
      }
    },
    methods:{
      agregar(){
    if(this.newname && this.newcantidad && this.newprecio){
      this.cosas.push({
        nombre: this.newname,
        cantidad: Number(this.newcantidad),
        precio: Number(this.newprecio)
});

            }
        }
    },
    computed:{
  
  resumen_stock(){
    let total = 0;
    for(let i = 0; i < this.cosas.length; i++){
      total = total + Number(this.cosas[i].cantidad);
    }
    return total;
  },

 
  subtotal(){
    let sub = 0;
    for(let i = 0; i < this.cosas.length; i++){
      sub = sub + (this.cosas[i].precio * this.cosas[i].cantidad);
    }
    return sub;
  },

  iva(){
    return this.subtotal * 0.16;
  },

  dinero_invertido(){
    return this.subtotal + this.iva;
  }
}

});