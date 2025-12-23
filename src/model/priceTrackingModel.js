export const addTracking = async (data) => {
  const [result] = await db.query(
    `INSERT INTO price_trackings 
     (user_id, product_url, product_name, last_price) 
     VALUES (?, ?, ?, ?)`,
    [data.user_id, data.url, data.name, data.price]
  );
  return result;
};

export const getUserTrackings = async (userId) => {
  const [rows] = await db.query(
    `SELECT * FROM price_trackings WHERE user_id = ?`,
    [userId]
  );
  return rows;
};
