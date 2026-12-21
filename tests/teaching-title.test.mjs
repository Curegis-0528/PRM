import test from "node:test";
import assert from "node:assert/strict";
import { displayTeachingTitle } from "../lib/teaching-title.ts";

const display = (seriesId, title) => displayTeachingTitle({ seriesId, title });

test("numbered teaching parts use parenthesized Roman numerals", () => {
  assert.equal(display("superiority-of-prayer", "The Superiority of Prayer 3"), "The Superiority of Prayer (III)");
  assert.equal(display("discipleship-manual-series", "The Goals of Discipleship 4"), "The Goals of Discipleship (IV)");
  assert.equal(display("discipleship-manual-series", "The Goals of Discipleship 9"), "The Goals of Discipleship (IX)");
  assert.equal(display("discipleship-manual-series", "Introduction to Biblical Discipleship 2"), "Introduction to Biblical Discipleship (II)");
  assert.equal(display("priesthood-series", "The Elements of Priesthood 1"), "The Elements of Priesthood (I)");
  assert.equal(display("basic-doctrine-series", "Understanding Substitution part 3"), "Understanding Substitution (III)");
  assert.equal(display("purpose-series", "Becoming like Christ pt 2."), "Becoming like Christ (II)");
  assert.equal(display("financial-freedom-series", "The Journey to Financial Freedom 2 - Principles of Financial Management and Growth 3"), "The Journey to Financial Freedom (II) - Principles of Financial Management and Growth (III)");
  assert.equal(display("the-believers-foundation", "The Believer’s Foundation – Christ Foundation 20"), "The Believer’s Foundation – Christ Foundation (XX)");
  assert.equal(display("wisdom-series", "Get Wisdom 2"), "Get Wisdom (II)");
});

test("already Roman and unnumbered titles stay intact", () => {
  assert.equal(display("purpose-series", "The Stages of Destiny (II)"), "The Stages of Destiny (II)");
  assert.equal(display("discipleship-manual-series", "The Goals of Discipleship"), "The Goals of Discipleship");
  assert.equal(display("basic-doctrine-series", "Understanding Substitution (interactive session)"), "Understanding Substitution (interactive session)");
  assert.equal(display("basic-doctrine-series", "Psalm 23"), "Psalm 23");
});
