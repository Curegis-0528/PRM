import test from "node:test";
import assert from "node:assert/strict";
import { TELEGRAM_CHANNEL_URL, teachingsForSeries } from "../content/teaching-catalog.ts";

const expected = {
  "superiority-of-prayer": [3309,3381,3382,3464,3465,3475,3477,3505,3506,3561,3562,3581,3582,3607,3608,3638,3639,3675,3676,3677,3704,3705],
  "discipleship-manual-series": [2574,2575,2660,2661,2727,2728,2800,2801,2843,2844,2897,2898,2943,2944,3001,3070,3071,3072],
  "purpose-series": [1440,1441,1445,1446,1447,1467,1468],
  "priesthood-series": [1481,1482,1486,1500,1501,1505,1510,1511,1514,1515,1516,1517],
  "financial-freedom-series": [1337,1338,1343,1344,1351],
  "the-believers-foundation": [3720,3721,3722,3723,3766,3767,3768,3769,3770,3771,3786,3787,3788,3789,3790,3791,3801,3792,3793,3794,3795,3796,3797,3798,3799,3807,3808,3809,3810,3811,3812,3813,3814,3815],
  "basic-doctrine-series": [574,575,576,607,609,614,621,622,633,634,635,645],
  "wisdom-series": [2024,2025,2031,2036,2037,2043,2044],
};

test("117 supplied teachings retain their collection, sequence and exact Telegram post", () => {
  const ids = new Set();
  const supplied = Object.entries(expected);
  assert.equal(supplied.reduce((total, [, ids]) => total + ids.length, 0), 117);
  for (const [seriesId, expectedIds] of supplied) {
    const teachings = teachingsForSeries(seriesId);
    assert.equal(teachings.length, expectedIds.length, seriesId);
    teachings.forEach((teaching, index) => {
      assert.equal(teaching.seriesId, seriesId);
      assert.equal(teaching.sequence, index + 1);
      assert.equal(teaching.telegramUrl, `${TELEGRAM_CHANNEL_URL}/${expectedIds[index]}`);
      assert.ok(teaching.title.length > 0);
      assert.equal(ids.has(teaching.id), false, `duplicate ${teaching.id}`);
      ids.add(teaching.id);
    });
  }
});

test("new collection dates and intentionally non-numeric ordering are retained", () => {
  const prayer = teachingsForSeries("superiority-of-prayer");
  const foundation = teachingsForSeries("the-believers-foundation");
  const wisdom = teachingsForSeries("wisdom-series");
  for (const teaching of [...prayer, ...foundation, ...wisdom]) {
    assert.match(teaching.datedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(`${teaching.datedAt}T00:00:00Z`).toISOString().slice(0, 10), teaching.datedAt);
  }
  assert.equal(prayer[0].datedAt, "2026-06-12");
  assert.equal(prayer.at(-1).datedAt, "2026-09-12");
  assert.equal(prayer.some((teaching) => teaching.title === "The Superiority of Prayer 2"), false);
  assert.equal(foundation[16].telegramUrl, `${TELEGRAM_CHANNEL_URL}/3801`);
  assert.equal(foundation[16].datedAt, "2026-10-07");
  assert.equal(foundation[17].telegramUrl, `${TELEGRAM_CHANNEL_URL}/3792`);
  assert.equal(foundation[17].datedAt, "2026-10-08");
  assert.equal(wisdom[0].datedAt, "2024-09-07");
  assert.equal(wisdom.at(-1).datedAt, "2024-09-28");
});
