const pool = require('../db/pool');

// GET all items
async function getAllItems(req, res) {
  try {
    const result = await pool.query('SELECT * FROM schemes ORDER BY id ASC');
    res.json({ count: result.rows.length, items: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET single item
async function getItemById(req, res) {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM schemes WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Scheme not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// POST create item
async function createItem(req, res) {
  try {
    const {
      name, description, min_age, max_age,
      min_income, max_income, gender,
      occupation, state, category, eligibility_logic
    } = req.body;

    if (!name || !category) {
      return res.status(400).json({ error: 'name and category are required' });
    }

    const result = await pool.query(
      `INSERT INTO schemes 
        (name, description, min_age, max_age, min_income, max_income, gender, occupation, state, category, eligibility_logic)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
       RETURNING *`,
      [name, description, min_age, max_age, min_income, max_income, gender, occupation, state, category, eligibility_logic]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// PUT update item
async function updateItem(req, res) {
  try {
    const { id } = req.params;
    const {
      name, description, min_age, max_age,
      min_income, max_income, gender,
      occupation, state, category, eligibility_logic
    } = req.body;

    const result = await pool.query(
      `UPDATE schemes SET
        name=$1, description=$2, min_age=$3, max_age=$4,
        min_income=$5, max_income=$6, gender=$7,
        occupation=$8, state=$9, category=$10, eligibility_logic=$11
       WHERE id=$12 RETURNING *`,
      [name, description, min_age, max_age, min_income, max_income, gender, occupation, state, category, eligibility_logic, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Scheme not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// DELETE item
async function deleteItem(req, res) {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM schemes WHERE id=$1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Scheme not found' });
    }
    res.json({ message: 'Scheme deleted successfully', item: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET explain eligibility
async function explainItem(req, res) {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT name, eligibility_logic FROM schemes WHERE id=$1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Scheme not found' });
    }
    const { name, eligibility_logic } = result.rows[0];
    res.json({
      scheme: name,
      explanation: eligibility_logic
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  explainItem
};