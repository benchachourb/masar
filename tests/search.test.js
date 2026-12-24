import assert from 'node:assert/strict';
import { test } from 'node:test';
import { maze, search } from '../src/search.js';

test('Dijkstra and A* agree on 300 random maps, others are never cheaper', () => {
  for (let n = 0; n < 300; n++) {
    const cells = Array.from({ length: 150 }, () => [0, 1, 1, 1, 5][Math.floor(Math.random() * 5)]);
    cells[0] = cells[149] = 1;
    const [a, d, g, b] = ['astar', 'dijkstra', 'greedy', 'bfs'].map((x) => search(cells, 15, 0, 149, x));
    assert.equal(a.cost, d.cost);
    assert.ok(g.cost >= d.cost && b.cost >= d.cost && b.path.length <= d.path.length);
    if (a.path.length) assert.equal(a.path.slice(1).reduce((s, i) => s + cells[i], 0), a.cost);
  }
});
test('walls can block, and every maze has a route', () => {
  assert.deepEqual(search([1, 0, 1], 3, 0, 2, 'astar').path, []);
  for (let n = 0; n < 20; n++) assert.ok(search(maze(41, 21), 41, 42, 19 * 41 + 39, 'bfs').path.length);
});
