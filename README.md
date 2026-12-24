<div align="center">

# مسار · Masar

**ارسم خريطة وقارن بين أربع خوارزميات تبحث عن الطريق**<br>
Watch four path-finding algorithms work on your own map

[![Tests](https://github.com/benchachourb/masar/actions/workflows/tests.yml/badge.svg)](https://github.com/benchachourb/masar/actions/workflows/tests.yml)

### [▶ جرّبه الآن · Try it](https://benchachourb.github.io/masar/)

<img src="docs/home.png" width="250" alt="مسار · Masar"> <img src="docs/use.png" width="250" alt="مسار · Masar">

</div>

## ماذا يفعل

| | |
|---|---|
| **ارسم** | جدران، ورمال بطيئة، وبداية ونهاية تحرّكها |
| **قارن** | A* و Dijkstra والبحث الجشع و BFS: الكلفة وعدد الخلايا المفحوصة |
| **متاهات** | أنشئ متاهة أو عوائق عشوائية بضغطة |

## In English

- Draw walls and slow ground, move the start and the goal.
- Compare A*, Dijkstra, greedy best-first and BFS.
- Generate mazes and random obstacles.

## كيف بُني · How it is built

Plain HTML, CSS and JavaScript with no build step and no library.

```text
index.html       الصفحة
src/app.js       الواجهة
src/search.js    خوارزميات البحث والمتاهة
assets/          التصميم والخطوط
tests/           الاختبارات
```

## التشغيل · Run

```bash
python3 -m http.server    # http://localhost:8000
npm test                  # Node 22
```

The IBM Plex font is under the OFL; its licence is in `assets/fonts/`.
