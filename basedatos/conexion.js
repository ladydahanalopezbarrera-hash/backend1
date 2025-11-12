const mongoose = require('mongoose');

const conexion = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://dhna_lop:MUSzpNyS5TcjsBDr@redsocial.uwfyrcw.mongodb.net/mi_blog?retryWrites=true&w=majority&appName=RedSocial"
    );

    console.log("✅ Conectado exitosamente a MongoDB Atlas (mi_blog)!");
  } catch (error) {
    console.error("❌ Error al conectar a MongoDB Atlas:", error.message);
    throw new Error("No se puede conectar a la base de datos");
  }
};

module.exports = { conexion };
