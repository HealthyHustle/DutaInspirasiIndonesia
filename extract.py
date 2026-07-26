import re

with open(r'C:\Users\wow10\.gemini\antigravity-ide\brain\fc046f89-013b-4c80-829d-9f1f45c0ef2a\.system_generated\steps\60\content.md', 'r', encoding='utf-8') as f:
    text = f.read()

m = re.search(r'<svg.*?</svg>', text, re.DOTALL)
if m:
    with open(r'c:\Users\wow10\Documents\penelitian\DII\garuda-pancasila.svg', 'w', encoding='utf-8') as f:
        f.write(m.group(0))

with open(r'C:\Users\wow10\.gemini\antigravity-ide\brain\fc046f89-013b-4c80-829d-9f1f45c0ef2a\.system_generated\steps\111\content.md', 'r', encoding='utf-8') as f:
    text2 = f.read()

m2 = re.search(r'<svg.*?</svg>', text2, re.DOTALL)
if m2:
    with open(r'c:\Users\wow10\Documents\penelitian\DII\indonesia-map.svg', 'w', encoding='utf-8') as f:
        f.write(m2.group(0))

print("Python extracted SVGs successfully!")
