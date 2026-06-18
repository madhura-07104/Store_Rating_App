const db = require("../config/db");

exports.createStore = async (req, res) => {
  try {
    const { name, address } = req.body;

    await db.query(
      "INSERT INTO stores (name, address) VALUES (?, ?)",
      [name, address]
    );

    res.status(201).json({
      message: "Store created successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.getStores = async (req, res) => {
  try {
    const [stores] = await db.query("SELECT * FROM stores");

    res.status(200).json(stores);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};