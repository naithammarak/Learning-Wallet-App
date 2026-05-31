import os

# 1. อ่านไฟล์ styles.css ต้นฉบับ
css_path = os.path.join('static', 'styles.css')
with open(css_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

# 2. กำหนดช่วงบรรทัด (0-indexed)
theme_lines = lines[0:68]        # Line 1-68
layout_lines = lines[68:389]      # Line 69-389
components_lines = lines[389:861]  # Line 390-861
transactions_lines = lines[861:]  # Line 862-end

# 3. ฟังก์ชันเขียนไฟล์ย่อย
def write_css_file(filename, content_lines):
    path = os.path.join('static', filename)
    with open(path, 'w', encoding='utf-8') as f:
        f.writelines(content_lines)
    print(f"Success: {path} ({len(content_lines)} lines)")

# 4. เขียนไฟล์ย่อยทั้ง 4 ไฟล์
write_css_file('theme.css', theme_lines)
write_css_file('layout.css', layout_lines)
write_css_file('components.css', components_lines)
write_css_file('transactions.css', transactions_lines)

# 5. เขียนทับไฟล์ styles.css เดิมให้เป็นตัวเชื่อมนำเข้า (Imports)
imports_content = """/* MAIN STYLESHEET - IMPORTS */
@import url('/static/theme.css');
@import url('/static/layout.css');
@import url('/static/components.css');
@import url('/static/transactions.css');
"""

with open(css_path, 'w', encoding='utf-8') as f:
    f.write(imports_content)

print(f"Success: overwrote main file {css_path}")
