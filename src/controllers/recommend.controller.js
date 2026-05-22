const pool = require('../db/pool');

async function recommend(req, res) {
  try {
    const { name, age, income, gender, occupation, state } = req.body;

    // Validate required fields
    if (!age || !income || !gender || !occupation || !state) {
      return res.status(400).json({
        error: 'Missing required fields: age, income, gender, occupation, state are all required.'
      });
    }

    // Fetch all schemes
    const result = await pool.query('SELECT * FROM schemes');
    const schemes = result.rows;

    // Score each scheme
    const scored = schemes.map((scheme) => {
      let score = 0;
      const reasons = [];

      // Age check
      if (age >= scheme.min_age && age <= scheme.max_age) {
        score += 2;
        reasons.push(`Age ${age} is within the eligible range (${scheme.min_age}-${scheme.max_age})`);
      } else {
        return null; // Hard fail
      }

      // Income check
      if (income >= scheme.min_income && income <= scheme.max_income) {
        score += 2;
        reasons.push(`Income ₹${income} is within the eligible range (₹${scheme.min_income}-₹${scheme.max_income})`);
      } else {
        return null; // Hard fail
      }

      // Gender check
      if (scheme.gender === 'any' || scheme.gender === gender) {
        score += 1;
        reasons.push(`Gender requirement met (${scheme.gender})`);
      } else {
        return null; // Hard fail
      }

      // Occupation check (soft match)
      if (scheme.occupation === 'any' || scheme.occupation === occupation) {
        score += 2;
        reasons.push(`Occupation '${occupation}' matches scheme requirement`);
      }

      // State check (soft match)
      if (scheme.state === 'any' || scheme.state === state) {
        score += 1;
        reasons.push(`State '${state}' matches scheme requirement`);
      }

      return { scheme, score, reasons };
    });

    // Filter out nulls and sort by score
    const eligible = scored
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    if (eligible.length === 0) {
      return res.status(200).json({
        message: 'No matching schemes found for the given profile.',
        recommendations: []
      });
    }

    // Format response
    const recommendations = eligible.map((item, index) => ({
      rank: index + 1,
      scheme_id: item.scheme.id,
      scheme_name: item.scheme.name,
      category: item.scheme.category,
      description: item.scheme.description,
      match_score: item.score,
      reasoning: `${item.scheme.name} is a strong match for ${name || 'the applicant'} because: ${item.reasons.join('. ')}. ${item.scheme.eligibility_logic}`
    }));

    res.json({
      profile: { name, age, income, gender, occupation, state },
      recommendations
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { recommend };