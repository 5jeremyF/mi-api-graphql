import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

// ==========================================
// 1. FUENTE DE DATOS (Simulación de Base de Datos)
// ==========================================
const autores = [
  { id: "1", nombre: "Gabriel García Márquez", pais: "Colombia" },
  { id: "2", nombre: "J.K. Rowling", pais: "Reino Unido" },
  { id: "3", nombre: "George R.R. Martin", pais: "Estados Unidos" }
];

const libros = [
  { id: "101", titulo: "Cien años de soledad", anio: 1967, autorId: "1" },
  { id: "102", titulo: "El amor en los tiempos del cólera", anio: 1985, autorId: "1" },
  { id: "103", titulo: "Harry Potter y la piedra filosofal", anio: 1997, autorId: "2" },
  { id: "104", titulo: "Juego de Tronos", anio: 1996, autorId: "3" }
];

// ==========================================
// 2. SCHEMA GRAPHQL (Definición de Tipos)
// ==========================================
const typeDefs = `#graphql
  # Entidad Autor
  type Autor {
    id: ID!
    nombre: String!
    pais: String!
    libros: [Libro]
  }

  # Entidad Libro
  type Libro {
    id: ID!
    titulo: String!
    anio: Int!
    autor: Autor
  }

  # Consultas Disponibles (Queries)
  type Query {
    libros: [Libro]
    libro(id: ID!): Libro
    autores: [Autor]
    autor(id: ID!): Autor
    librosPorAnio(anio: Int!): [Libro]
  }
`;

// ==========================================
// 3. RESOLVERS (Lógica de las Consultas)
// ==========================================
const resolvers = {
  Query: {
    libros: () => libros,
    libro: (_, args) => libros.find(libro => libro.id === args.id),
    autores: () => autores,
    autor: (_, args) => autores.find(autor => autor.id === args.id),
    librosPorAnio: (_, args) => libros.filter(libro => libro.anio === args.anio)
  },

  Libro: {
    autor: (parent) => {
      return autores.find(autor => autor.id === parent.autorId);
    }
  },

  Autor: {
    libros: (parent) => {
      return libros.filter(libro => libro.autorId === parent.id);
    }
  }
};

// ==========================================
// 4. INICIALIZACIÓN DEL SERVIDOR
// ==========================================
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`🚀 Servidor listo en: ${url}`);