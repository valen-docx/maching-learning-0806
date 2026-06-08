import{Schema,model} from "mongoose";
const esqueleto_tabla = new Schema (
    {
        pelicula : String,
        reseña : String,
        calificacion : Number
    }
)
export const Tabla = new model ("tabla_pelicula", esqueleto_tabla)
