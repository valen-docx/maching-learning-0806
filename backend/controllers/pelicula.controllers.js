import { Tabla } from "../models/pelicula.models.js";
Tabla.create(
    {
        pelicula : "Zatura",
        reseña : "buena para ver en familia",
        calificacion : 92
    }
)
export const test = () => console.log("conectando a app")
