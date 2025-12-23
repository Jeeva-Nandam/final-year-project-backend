export const addProduct = async (req, res) => {
  const { url, name, price } = req.body;
  const user_id = req.user.id;

  await addTracking({ user_id, url, name, price });

  return res.json({ message: "Product tracking added" });
};

export const getProducts = async (req, res) => {
  const products = await getUserTrackings(req.user.id);
  return res.json(products);
};
