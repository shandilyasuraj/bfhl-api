const express = require('express');
const app = express();

app.use(express.json());

const USER_FULL_NAME = 'suraj_shandilya'; // lowercase with underscore
const DOB_DDMMYYYY = '13102004';
const USER_ID = `${USER_FULL_NAME}_${DOB_DDMMYYYY}`;
const EMAIL = 'shandilyasuraj98@gmail.com'; // TODO: replace with actual email
const ROLL = '22BEC0204';

function isNumericString(s) {
  return typeof s === 'string' && /^[0-9]+$/.test(s);
}

function isAlphabeticString(s) {
  return typeof s === 'string' && /^[A-Za-z]+$/.test(s);
}

function toAlternatingCaps(str) {
  let res = '';
  for (let i = 0; i < str.length; i++) {
    res += i % 2 === 0 ? str[i].toUpperCase() : str[i].toLowerCase();
  }
  return res;
}

app.post('/bfhl', (req, res) => {
  try {
    const body = req.body;
    if (!body || !Array.isArray(body.data)) {
      return res.status(200).json({
        is_success: false,
        user_id: USER_ID,
        email: EMAIL,
        roll_number: ROLL,
        odd_numbers: [],
        even_numbers: [],
        alphabets: [],
        special_characters: [],
        sum: '0',
        concat_string: ''
      });
    }

    const data = body.data;

    const odd_numbers = [];
    const even_numbers = [];
    const alphabets = [];
    const special_characters = [];

    let sum = 0;
    const alphabetChars = [];

    for (const item of data) {
      const s = String(item);

      if (isNumericString(s)) {
        const n = parseInt(s, 10);
        if (n % 2 === 0) {
          even_numbers.push(s);
        } else {
          odd_numbers.push(s);
        }
        sum += n;
        continue;
      }

      if (isAlphabeticString(s)) {
        alphabets.push(s.toUpperCase());
        // collect individual characters for concat_string
        for (const ch of s) alphabetChars.push(ch);
        continue;
      }

      // everything else as special chars (character by character if single-char symbols;
      // push the whole token to match examples where e.g., "&", "-", "*" are individual entries)
      if (s.length === 1) {
        special_characters.push(s);
      } else {
        // For multi-char mixed tokens (e.g., "a1", "abc!", "3.5"), push each non-alnum char individually
        // and keep the token as special to preserve clarity; the problem statement expects specials bucket.
        special_characters.push(s);
      }
    }

    // Build concat string: reverse order of collected alphabetical characters from input
    const reversedChars = alphabetChars.reverse().join('');
    const concat_string = toAlternatingCaps(reversedChars);

    return res.status(200).json({
      is_success: true,
      user_id: USER_ID,
      email: EMAIL,
      roll_number: ROLL,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: String(sum),
      concat_string
    });
  } catch (e) {
    return res.status(200).json({
      is_success: false,
      user_id: USER_ID,
      email: EMAIL,
      roll_number: ROLL,
      odd_numbers: [],
      even_numbers: [],
      alphabets: [],
      special_characters: [],
      sum: '0',
      concat_string: ''
    });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
