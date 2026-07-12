import { Tabla } from "../models/predicion.models.js";
Tabla.create(
    {
    Nombre: "Juan Rodrigo",
    Matricula: "23080300",
    Carrera: "Inteligencia Artificial",
    Materias: [
        { Materia: "Vision por computadora", Primer_Parcial: 8.5, Segundo_Parcial: 8.8, Promedio_cada_materia: 8.65, Prediccion_Tercer_Parcial: 8.65, Status: true},
        { Materia: "Machine Learning", Primer_Parcial: 9.2, Segundo_Parcial: 9.6, Promedio_cada_materia: 9.4, Prediccion_Tercer_Parcial: 9.4, Status: true},
        { Materia: "Mineria de datos", Primer_Parcial: 8.0, Segundo_Parcial: 8.4, Promedio_cada_materia: 8.2, Prediccion_Tercer_Parcial: 8.2, Status: true},
        { Materia: "Ingles", Primer_Parcial: 9.5, Segundo_Parcial: 9.5, Promedio_cada_materia: 9.5, Prediccion_Tercer_Parcial: 9.5, Status: true},
        { Materia: "Proyecto Integrador", Primer_Parcial: 8.8, Segundo_Parcial: 9.2, Promedio_cada_materia: 9.0, Prediccion_Tercer_Parcial: 9.0, Status: true},
    ],
        Media: 8.95,
        Rango: 1.3,
}
)
export const test = () => console.log("conectando a app")
