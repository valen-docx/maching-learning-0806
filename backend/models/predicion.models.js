import{Schema,model} from "mongoose";
const esqueleto_tabla = new Schema (
    {
    
    Nombre: String,
    Matricula: String,
    Carrera: String,
    Materias: Array,
    Media: Number,
    Rango: Number
}
)
export const Tabla = new model ("tabla_prediccion", esqueleto_tabla)
