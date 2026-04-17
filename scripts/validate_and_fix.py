"""
Read script.js, extract the translations object, rebuild it cleanly,
remove duplicated junk at the end, and write back a fixed version.
"""
import re

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "r", encoding="utf-8") as f:
    full = f.read()

# The structure is:
# Lines 1-344: preloader, scroll, canvas, navbar, counters, language switcher setup
# Line 345: "// Full translation data"
# Line 346: "    const translations = {"
# Line 347-513: en: { ... },
# Line 515-681: ar: { ... },  
# Line 683-849: tr: { ... }
# Line 850: "    };"
# Lines 852-895: applyLanguage function, click handlers, auto-apply, closing }
# Lines 896-931: JUNK (duplicate TR keys sitting outside any valid JS structure)

# Step 1: Find line 895 (closing } of the if block) and everything after is junk
# Let's find the exact position

lines = full.split('\n')
print(f"Total lines: {len(lines)}")

# Find the closing brace of the if(langBtn && langDropdown) block
# Search for the pattern: line is just "}" and next line starts with junk or is blank
# The closing } should be around line 895

# Find applyLanguage function
apply_line = None
for i, line in enumerate(lines):
    if 'function applyLanguage(' in line:
        apply_line = i
        break
print(f"applyLanguage at line {apply_line + 1}")

# Find the auto-apply saved language block
auto_apply_end = None
for i in range(len(lines) - 1, -1, -1):
    if lines[i].strip() == '}' and i > apply_line:
        # Check if this is the closing of the if block
        # Walk backwards to see context
        auto_apply_end = i
        break

print(f"Last closing brace at line {auto_apply_end + 1}")

# Is there junk after?
after = '\n'.join(lines[auto_apply_end + 1:]).strip()
if after:
    print(f"JUNK after closing brace ({len(after)} chars):")
    print(after[:200])
    print("...")
    
    # Remove the junk
    clean_lines = lines[:auto_apply_end + 1]
    new_full = '\n'.join(clean_lines) + '\n'
else:
    new_full = full
    print("No junk found after closing brace")

# Step 2: Also fix the missing comma between pg_about_vision_d2 and pg_about_journey_t
# in the EN block (line ~383-384)
# Check for this pattern: a line ending with ' or " followed by a line with an unquoted key
# without a comma separating them

# Actually, let's do a comprehensive comma fix
# Find all lines inside translations that end without a comma but are followed by another key

def fix_missing_commas(text):
    """Fix missing commas between consecutive key-value pairs in JS objects."""
    lines = text.split('\n')
    fixed_lines = []
    
    in_translations = False
    
    for i, line in enumerate(lines):
        stripped = line.strip()
        
        if 'const translations = {' in line:
            in_translations = True
        
        if in_translations and i + 1 < len(lines):
            next_stripped = lines[i + 1].strip()
            
            # Current line ends a string value (ends with ' or ")
            # Next line starts a new key (starts with an identifier or quoted string followed by :)
            if (stripped.endswith("'") or stripped.endswith('"')) and \
               not stripped.endswith("',") and not stripped.endswith('",') and \
               not stripped.endswith("';") and not stripped.endswith('";'):
                # Check if next line is a key
                if next_stripped and not next_stripped.startswith('}') and \
                   not next_stripped.startswith('//') and \
                   not next_stripped.startswith('{') and \
                   next_stripped != '':
                    # Check if it looks like a key: value pair
                    if re.match(r"^['\"]?\w+['\"]?\s*:", next_stripped) or \
                       re.match(r"^//", next_stripped):
                        if not re.match(r"^//", next_stripped):
                            # Missing comma!
                            print(f"  Fixed missing comma at line {i + 1}: {stripped[-40:]}")
                            line = line.rstrip() + ','
            
            if 'applyLanguage' in line:
                in_translations = False
        
        fixed_lines.append(line)
    
    return '\n'.join(fixed_lines)

new_full = fix_missing_commas(new_full)

# Step 3: Fix double commas
new_full = re.sub(r',\s*,', ',', new_full)

with open("/Users/ahmeddiaa230/Documents/WebDevelopers/Tempalet/NoirBaytes/js/script.js", "w", encoding="utf-8") as f:
    f.write(new_full)

print(f"\nSUCCESS: Cleaned script.js")
print(f"Original: {len(lines)} lines, {len(full)} chars")
print(f"New: {len(new_full.split(chr(10)))} lines, {len(new_full)} chars")
