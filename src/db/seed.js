const pool = require('./pool');

const schemes = [
  {
    name: 'PM Kisan Samman Nidhi',
    description: 'Direct income support of Rs 6000/year to farmer families.',
    min_age: 18, max_age: 99,
    min_income: 0, max_income: 200000,
    gender: 'any',
    occupation: 'farmer',
    state: 'any',
    category: 'agriculture',
    eligibility_logic: 'Applicant must be a farmer aged 18+, with annual income below 2 lakhs.'
  },
  {
    name: 'Ayushman Bharat PM-JAY',
    description: 'Health insurance cover of Rs 5 lakh per family per year.',
    min_age: 0, max_age: 99,
    min_income: 0, max_income: 300000,
    gender: 'any',
    occupation: 'any',
    state: 'any',
    category: 'health',
    eligibility_logic: 'Family income must be below 3 lakhs. No age restriction.'
  },
  {
    name: 'PM MUDRA Yojana',
    description: 'Loans up to Rs 10 lakh for small business owners.',
    min_age: 18, max_age: 65,
    min_income: 0, max_income: 500000,
    gender: 'any',
    occupation: 'self-employed',
    state: 'any',
    category: 'business',
    eligibility_logic: 'Must be self-employed aged 18-65 with income below 5 lakhs.'
  },
  {
    name: 'Beti Bachao Beti Padhao',
    description: 'Scholarship and welfare support for girl children.',
    min_age: 0, max_age: 18,
    min_income: 0, max_income: 300000,
    gender: 'female',
    occupation: 'any',
    state: 'any',
    category: 'education',
    eligibility_logic: 'Must be a girl child under 18 from a family with income below 3 lakhs.'
  },
  {
    name: 'National Scholarship Portal - Merit Scholarship',
    description: 'Merit based scholarship for students pursuing higher education.',
    min_age: 16, max_age: 25,
    min_income: 0, max_income: 250000,
    gender: 'any',
    occupation: 'student',
    state: 'any',
    category: 'education',
    eligibility_logic: 'Must be a student aged 16-25 with family income below 2.5 lakhs.'
  },
  {
    name: 'PM Awas Yojana Urban',
    description: 'Housing subsidy for urban poor to build or buy homes.',
    min_age: 21, max_age: 99,
    min_income: 0, max_income: 600000,
    gender: 'any',
    occupation: 'any',
    state: 'any',
    category: 'housing',
    eligibility_logic: 'Must be 21+ with income below 6 lakhs and no pucca house owned.'
  },
  {
    name: 'Sukanya Samriddhi Yojana',
    description: 'Savings scheme for girl child with high interest rate.',
    min_age: 0, max_age: 10,
    min_income: 0, max_income: 999999999,
    gender: 'female',
    occupation: 'any',
    state: 'any',
    category: 'savings',
    eligibility_logic: 'Must be a girl child below 10 years of age. No income restriction.'
  },
  {
    name: 'Atal Pension Yojana',
    description: 'Pension scheme for unorganised sector workers.',
    min_age: 18, max_age: 40,
    min_income: 0, max_income: 999999999,
    gender: 'any',
    occupation: 'any',
    state: 'any',
    category: 'pension',
    eligibility_logic: 'Must be aged 18-40. No income restriction. For unorganised sector.'
  },
  {
    name: 'PM Ujjwala Yojana',
    description: 'Free LPG connection to women from BPL households.',
    min_age: 18, max_age: 99,
    min_income: 0, max_income: 100000,
    gender: 'female',
    occupation: 'any',
    state: 'any',
    category: 'energy',
    eligibility_logic: 'Must be a woman aged 18+ from BPL household with income below 1 lakh.'
  },
  {
    name: 'Kisan Credit Card',
    description: 'Credit card for farmers to meet agricultural expenses.',
    min_age: 18, max_age: 75,
    min_income: 0, max_income: 999999999,
    gender: 'any',
    occupation: 'farmer',
    state: 'any',
    category: 'agriculture',
    eligibility_logic: 'Must be a farmer aged 18-75. No income restriction.'
  },
  {
    name: 'Stand Up India',
    description: 'Loans between 10 lakh to 1 crore for SC/ST and women entrepreneurs.',
    min_age: 18, max_age: 99,
    min_income: 0, max_income: 999999999,
    gender: 'any',
    occupation: 'self-employed',
    state: 'any',
    category: 'business',
    eligibility_logic: 'Must be self-employed, aged 18+. Priority to women and SC/ST applicants.'
  },
  {
    name: 'PM Scholarship Scheme for RPF',
    description: 'Scholarship for children of Railway Protection Force personnel.',
    min_age: 16, max_age: 25,
    min_income: 0, max_income: 999999999,
    gender: 'any',
    occupation: 'student',
    state: 'any',
    category: 'education',
    eligibility_logic: 'Must be a student aged 16-25 and child of RPF/RPSF personnel.'
  },
  {
    name: 'Deen Dayal Upadhyaya Grameen Kaushalya Yojana',
    description: 'Free skill training and job placement for rural youth.',
    min_age: 15, max_age: 35,
    min_income: 0, max_income: 200000,
    gender: 'any',
    occupation: 'any',
    state: 'any',
    category: 'skill',
    eligibility_logic: 'Must be rural youth aged 15-35 with income below 2 lakhs.'
  },
  {
    name: 'National Family Benefit Scheme',
    description: 'One time financial assistance to BPL families on death of breadwinner.',
    min_age: 18, max_age: 65,
    min_income: 0, max_income: 100000,
    gender: 'any',
    occupation: 'any',
    state: 'any',
    category: 'social',
    eligibility_logic: 'BPL family, breadwinner aged 18-65, income below 1 lakh.'
  },
  {
    name: 'PM Jeevan Jyoti Bima Yojana',
    description: 'Life insurance cover of Rs 2 lakh at very low premium.',
    min_age: 18, max_age: 50,
    min_income: 0, max_income: 999999999,
    gender: 'any',
    occupation: 'any',
    state: 'any',
    category: 'insurance',
    eligibility_logic: 'Must be aged 18-50 with a bank account. No income restriction.'
  }
];

async function seed() {
  try {
    await pool.query('DELETE FROM schemes');
    for (const scheme of schemes) {
      await pool.query(
        `INSERT INTO schemes 
          (name, description, min_age, max_age, min_income, max_income, gender, occupation, state, category, eligibility_logic)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
        [
          scheme.name, scheme.description,
          scheme.min_age, scheme.max_age,
          scheme.min_income, scheme.max_income,
          scheme.gender, scheme.occupation,
          scheme.state, scheme.category,
          scheme.eligibility_logic
        ]
      );
    }
    console.log('✅ Seeded 15 schemes successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  }
}

seed();