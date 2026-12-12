import test from "node:test";
import assert from "node:assert/strict";
import { TELEGRAM_CHANNEL_URL, teachingsForSeries } from "../content/teaching-catalog.ts";

const expected = {
  "discipleship-manual-series": [2574,2575,2660,2661,2727,2728,2800,2801,2843,2844,2897,2898,2943,2944,3001,3070,3071,3072],
  "purpose-series": [1440,1441,1445,1446,1447,1467,1468],
  "priesthood-series": [1481,1482,1486,1500,1501,1505,1510,1511,1514,1515,1516,1517],
  "financial-freedom-series": [1337,1338,1343,1344,1351],
  "basic-doctrine-series": [574,575,576,607,609,614,621,622,633,634,635,645],
};

test("54 supplied teachings retain their collection, sequence and exact Telegram post", () => {
  const ids = new Set();
  const supplied = Object.entries(expected);
  assert.equal(supplied.reduce((total, [, ids]) => total + ids.length, 0), 54);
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
