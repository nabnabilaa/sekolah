import os

file_path = r"C:\laragon\www\sekolah\app\backend\venv\Lib\site-packages\pydantic\_internal\_typing_extra.py"
with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Replace the specific regex line
old_line = r"_classvar_re = re.compile(r'((\w+\.)?Annotated\[)?(\w+\.)?ClassVar\[')"
# Wait, let's just find the `_classvar_re` line
lines = content.split('\n')
for i, line in enumerate(lines):
    if line.startswith('_classvar_re = re.compile('):
        lines[i] = r"_classvar_re = re.compile(r'(?:(?:\w+\.)?Annotated\[)?(?:\w+\.)?ClassVar\[')"

with open(file_path, "w", encoding="utf-8") as f:
    f.write('\n'.join(lines))

print("Patched pydantic regex successfully.")
