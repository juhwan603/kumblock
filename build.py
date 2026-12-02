import pathlib
s=pathlib.Path('src')
css=(s/'style.css').read_text();body=(s/'body.html').read_text();eng=(s/'engine.js').read_text();app=(s/'app.js').read_text()
assert '</script' not in eng and '</script' not in app.replace('<\\/script','')
html=f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>꿈블록</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 44 44%22%3E%3Crect x=%225%22 y=%2230%22 width=%2232%22 height=%2211%22 rx=%223.5%22 fill=%22%233fa7ff%22 stroke=%22%231d1b2f%22 stroke-width=%222.5%22/%3E%3Crect x=%229%22 y=%2219.5%22 width=%2228%22 height=%2211%22 rx=%223.5%22 fill=%22%232fbf71%22 stroke=%22%231d1b2f%22 stroke-width=%222.5%22/%3E%3Cpath d=%22M5 20v-4.5A7.5 7.5 0 0 1 12.5 8h8A7.5 7.5 0 0 1 28 15.5V20z%22 fill=%22%23ffd23f%22 stroke=%22%231d1b2f%22 stroke-width=%222.5%22/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Jua&family=Noto+Sans+KR:wght@400;700;800&display=swap" rel="stylesheet">
<style>
{css}</style>
</head>
<body>
{body}<script id="engineSrc">
{eng}</script>
<script>
{app}</script>
</body>
</html>
'''
pathlib.Path('index.html').write_text(html)
print(len(html))
