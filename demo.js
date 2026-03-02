const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://djimreb_db_user:XW4P1gF1vO569PYo@cluster1.gp26zyx.mongodb.net/";
const client = new MongoClient(uri);

async function runDemo() {
  try {
    await client.connect();
    const db = client.db("test_2");
    const products = db.collection("vêtements");

    console.log("\n--- Tous les produits ---");
    let allProducts = await products.find().toArray();
    console.log(allProducts);

    console.log("\n--- Produits rouges ---");
    let redItems = await products.find({ colors: "rouge" }).toArray();
    console.log(redItems);

    console.log("\n--- Ajouter un nouveau produit ---");
    const newProduct = {
      name: "Sneakers Blanches",
      category: "Chaussures",
      price: 60,
      colors: ["blanc"],
      inStock: true
    };
    const addResult = await products.insertOne(newProduct);
    console.log("Produit ajouté avec _id :", addResult.insertedId);

    console.log("\n--- Mettre à jour le prix de Casquette Baseball ---");
    await products.updateOne(
      { name: "Casquette Baseball" },
      { $set: { price: 25 } }
    );
    console.log("Prix mis à jour !");

    console.log("\n--- Démo terminée ---");
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

runDemo();
