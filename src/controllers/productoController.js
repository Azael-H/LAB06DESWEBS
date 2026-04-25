import Producto from "../models/Producto.js";

// CREAR
export const crearProducto = async (req, res) => {
  try {
    const producto = await Producto.create(req.body);

    return res.status(201).json({
      ok: true,
      data: producto
    });

  } catch (error) {
    return res.status(400).json({
      ok: false,
      mensaje: error.message
    });
  }
};

// LISTAR (con filtros + paginación + orden + búsqueda)
export const obtenerProductos = async (req, res) => {
  try {
    const { page = 1, limit = 5, categoria, nombre, order } = req.query;

    let filtro = {};

    // filtro por categoría
    if (categoria) {
      filtro.categoria = categoria;
    }

    // búsqueda por nombre
    if (nombre) {
      filtro.nombre = { $regex: nombre, $options: "i" };
    }

    // ordenamiento
    let sort = {};
    if (order === "asc") sort.precio = 1;
    if (order === "desc") sort.precio = -1;

    const productos = await Producto.find(filtro)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    return res.json({
      ok: true,
      data: productos
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: "Error del servidor"
    });
  }
};

// OBTENER POR ID
export const obtenerProducto = async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id);

    if (!producto) {
      return res.status(404).json({
        ok: false,
        mensaje: "Producto no encontrado"
      });
    }

    return res.json({
      ok: true,
      data: producto
    });

  } catch (error) {
    return res.status(400).json({
      ok: false,
      mensaje: "ID inválido"
    });
  }
};

// ACTUALIZAR
export const actualizarProducto = async (req, res) => {
  try {
    const producto = await Producto.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!producto) {
      return res.status(404).json({
        ok: false,
        mensaje: "Producto no encontrado"
      });
    }

    return res.json({
      ok: true,
      data: producto
    });

  } catch (error) {
    return res.status(400).json({
      ok: false,
      mensaje: error.message
    });
  }
};

// ELIMINAR
export const eliminarProducto = async (req, res) => {
  try {
    const producto = await Producto.findByIdAndDelete(req.params.id);

    if (!producto) {
      return res.status(404).json({
        ok: false,
        mensaje: "Producto no encontrado"
      });
    }

    return res.json({
      ok: true,
      mensaje: "Producto eliminado"
    });

  } catch (error) {
    return res.status(400).json({
      ok: false,
      mensaje: "ID inválido"
    });
  }
};