
export async function createProduct(req, res) {

    const { name, description, price, stock, category } = req.body;
    if (!name || !description || !price || !stock || !category) {
        return res.status(400).json({ message: "All fields are required" });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "At least one image is required" });
    }
    if (req.files.length > 5) {
      return res.status(400).json({ message: "Maximum 5 images allowed" });
    }


    res.send('create product...')

}