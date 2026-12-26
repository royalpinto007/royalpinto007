import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const assets = "https://assets.royalpinto007.com";
const key = "content/contributions.json";
const today = new Date().toISOString().slice(0, 10);
const current = Number(today.slice(0, 4));
const publish = process.argv.includes("--publish");
const colors = ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"];
const levels = ["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"];

async function read(path) {
  const response = await fetch(`${assets}/${path}`, { cache: "no-store" });
  assert.ok(response.ok, `Cannot read ${path}: ${response.status}`);
  return response.text();
}

async function write(path, body, type) {
  const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token } = process.env;
  assert.ok(account && token, "Missing R2 credentials");
  const url = `https://api.cloudflare.com/client/v4/accounts/${account}/r2/buckets/royalpinto007-assets/objects/${path}`;
  const response = await fetch(url, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": type },
    body,
  });
  assert.ok(response.ok, `Upload failed for ${path}: ${response.status}`);
}

function calendar(year) {
  const end = year === current ? today : `${year}-12-31`;
  const query = `{user(login:"royalpinto007"){contributionsCollection(
    from:"${year}-01-01T00:00:00Z",to:"${end}T23:59:59Z"
  ){contributionCalendar{totalContributions weeks{contributionDays{
    date contributionCount contributionLevel
  }}}}}}`;
  const raw = execFileSync("gh", ["api", "graphql", "-f", "query=" + query], {encoding:"utf8"});
  const result = JSON.parse(raw);
  assert.ok(!result.errors);
  const { weeks, totalContributions: total } = result.data.user.contributionsCollection.contributionCalendar;
  let sum = 0, labels = "", squares = "", previousMonth = -1;
  const cursor = new Date(Date.UTC(year, 0, 1));
  for (const [week, row] of weeks.entries()) {
    const x = 4 + week * 14;
    squares += `<g class="contribution-week" style="--week:${week}">`;
    for (const {date, contributionCount: count, contributionLevel} of row.contributionDays) {
      assert.equal(date, cursor.toISOString().slice(0, 10));
      const level = levels.indexOf(contributionLevel);
      assert.ok(level >= 0 && Number.isSafeInteger(count) && count >= 0);
      const day = cursor.getUTCDay();
      if ((day === 0 || week === 0) && cursor.getUTCMonth() !== previousMonth) {
        previousMonth = cursor.getUTCMonth();
        const month = cursor.toLocaleString("en-US", {month:"short", timeZone:"UTC"});
        labels += `<text x="${x}" y="12">${month}</text>`;
      }
      squares += `<rect x="${x}" y="${24+14*day}" width="11" height="11" rx="2" class="l${level}" fill="${colors[level]}" data-date="${date}" data-count="${count}" data-level="${level}"><title>${count} contribution${count===1?"":"s"} on ${date}</title></rect>`;
      sum += count;
      cursor.setUTCDate(cursor.getUTCDate()+1);
    }
    squares += "</g>";
  }
  assert.equal(cursor.getTime(), Date.parse(end)+86400000);
  assert.equal(sum, total);
  const svg = `<svg viewBox="0 0 ${weeks.length*14+4} 119" width="100%" role="img" aria-label="Royal Simpson Pinto's GitHub contributions in ${year}, through ${end}" xmlns="http://www.w3.org/2000/svg" class="wall-svg"><g fill="#57606a" font-family="system-ui,sans-serif" font-size="10">${labels}</g>${squares}</svg>`;
  return {year,total,svg};
}

const {years} = JSON.parse(await read(key));
assert.ok(years.length && years[0].year <= current);
const updates = [];
for (let year = years[0].year; year <= current; year++) {
  const update = calendar(year);
  const old = years.find(item => item.year === year);
  assert.ok(!old || update.total >= old.total, "GitHub returned fewer contributions. Check visibility before publishing.");
  console.log(year, update.total, "contributions through", today);
  updates.push(update);
  if (old) old.total = update.total;
  else years.unshift({year,total:update.total});
}
if (publish) {
  for (const {year, svg} of updates) {
    await write(`wall${year}.svg`, svg, "image/svg+xml");
    assert.ok(await read(`wall${year}.svg?v=${today}`) === svg, "Calendar verification failed");
  }
  await write(key, JSON.stringify({years}, null, 2)+"\n", "application/json");
  assert.deepEqual(JSON.parse(await read(key)).years, years);
}
