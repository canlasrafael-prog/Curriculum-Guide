import re

with open('App.tsx', 'r') as f:
    content = f.read()

# 1. Sidebar and Main Content
content = content.replace(
    '<aside className="hidden md:block w-72 flex-shrink-0 h-[calc(100vh-8rem)] sticky top-16 overflow-y-auto pr-4 scrollbar-hide z-30 bg-[#050814]/50 backdrop-blur-[12px] rounded-2xl p-4 border border-white/5 shadow-2xl">',
    '<aside className="hidden md:block w-72 flex-shrink-0 h-[calc(100vh-8rem)] sticky top-16 overflow-y-auto pr-4 scrollbar-hide z-30 bg-[#050814]/50 backdrop-blur-[12px] rounded-2xl p-4 border border-white/5 shadow-2xl sidebar">'
)
content = content.replace(
    '<main className="flex-grow max-w-4xl min-h-screen relative">',
    '<main className="flex-grow max-w-4xl min-h-screen relative main-content">'
)

# Logo text
content = content.replace(
    '<span className="font-display font-bold text-lg tracking-wide glow-text">EDUSPACE</span>',
    '<span className="font-display font-bold text-lg tracking-wide glow-text logo-text">EDUSPACE</span>'
)
content = content.replace(
    '<h1 className="font-display font-bold text-2xl text-[#f0f4ff] tracking-tight glow-text">EDUSPACE</h1>',
    '<h1 className="font-display font-bold text-2xl text-[#f0f4ff] tracking-tight glow-text logo-text">EDUSPACE</h1>'
)

# 2. Nav items
# nav-item
content = content.replace(
    'className={`flex items-center justify-between group p-3 rounded-xl transition-all duration-300 text-left ${activeTab === tab.id ? \'bg-[#00d4ff]/10 text-[#00d4ff] shadow-[0_0_20px_rgba(0,212,255,0.1)] border-l-4 border-[#00d4ff] lg:scale-[1.02]\' : \'text-[#8892a4] hover:text-[#f0f4ff] hover:bg-[#00d4ff]/5\'}`}',
    'className={`nav-item flex items-center justify-between group p-3 rounded-xl transition-all duration-300 text-left ${activeTab === tab.id ? \'active bg-[#00d4ff]/10 text-[#00d4ff] shadow-[0_0_20px_rgba(0,212,255,0.1)] border-l-4 border-[#00d4ff] lg:scale-[1.02]\' : \'text-[#8892a4] hover:text-[#f0f4ff] hover:bg-[#00d4ff]/5\'}`}'
)

# nav-icon
content = content.replace(
    '<span className={`transition-colors duration-300 ${activeTab === tab.id ? \'text-[#00d4ff]\' : \'text-[#8892a4] group-hover:text-[#00d4ff]\'}`}>{tab.icon}</span>',
    '<span className={`nav-icon transition-colors duration-300 ${activeTab === tab.id ? \'text-[#00d4ff]\' : \'text-[#8892a4] group-hover:text-[#00d4ff]\'}`}>{tab.icon}</span>'
)

# Mobile nav items
content = content.replace(
    'className={`flex items-center gap-4 p-4 rounded-xl transition-all text-left ${activeTab === tab.id ? \'bg-[#00d4ff]/10 text-[#00d4ff] border-l-4 border-[#00d4ff]\' : \'text-[#8892a4] hover:bg-[#0d1117]/5\'}`}',
    'className={`nav-item flex items-center gap-4 p-4 rounded-xl transition-all text-left ${activeTab === tab.id ? \'active bg-[#00d4ff]/10 text-[#00d4ff] border-l-4 border-[#00d4ff]\' : \'text-[#8892a4] hover:bg-[#0d1117]/5\'}`}'
)

# nav-section-title & nav-section
# "Section group labels have className nav-section-title", "Navigation groups have className nav-section"
# The current sidebar code:
# <nav className="flex flex-col gap-1.5">
content = content.replace(
    '<nav className="flex flex-col gap-1.5">',
    '<nav className="flex flex-col gap-1.5 nav-section">'
)
# Currently there isn't a explicit section title in the sidebar, but there is "Curriculum Guide 2026"
content = content.replace(
    '<div className="text-[#8892a4] text-[10px] tracking-[0.2em] uppercase font-bold pl-1">Curriculum Guide 2026</div>',
    '<div className="text-[#8892a4] text-[10px] tracking-[0.2em] uppercase font-bold pl-1 nav-section-title">Curriculum Guide 2026</div>'
)

# 3. Cards
# app-card
content = content.replace(
    'className="p-8 bg-[#111827] rounded-2xl border border-[#00d4ff]/15"',
    'className="p-8 bg-[#111827] rounded-2xl border border-[#00d4ff]/15 app-card"'
)
# Update Card component wrapper
content = content.replace(
    'className={`${color} p-8 rounded-2xl border border-[#00d4ff]/15 shadow-sm transition-all duration-300 group ${onClick ? \'cursor-pointer hover:shadow-md hover:border-nobel-gold/30 hover:scale-[1.01]\' : \'\'}`}',
    'className={`${color} p-8 rounded-2xl border border-[#00d4ff]/15 shadow-sm transition-all duration-300 group app-card ${onClick ? \'cursor-pointer hover:shadow-md hover:border-nobel-gold/30 hover:scale-[1.01]\' : \'\'}`}'
)

# glass-panel
# "For any panel or modal-like containers that use a frosted/glass look, add the className glass-panel"
content = content.replace(
    'className="p-12 bg-[#111827]/40 backdrop-blur-md rounded-3xl border border-[#00d4ff]/15 shadow-sm relative overflow-hidden"',
    'className="p-12 bg-[#111827]/40 backdrop-blur-md rounded-3xl border border-[#00d4ff]/15 shadow-sm relative overflow-hidden glass-panel"'
)
content = content.replace(
    'className="relative bg-[#111827] w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-[#00d4ff]/15"',
    'className="relative bg-[#111827] w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-[#00d4ff]/15 glass-panel"'
)

# 4. Buttons
# Let's add `btn` to all <button> and `btn-secondary` to ghost/outline ones.
# First, basic replacements
btn_replacements = [
    (r'<button([^>]*?)className="([^"]*?)"', r'<button\1className="btn \2"'),
    (r"<button([^>]*?)className='([^']*?)'", r"<button\1className='btn \2'"),
    (r'<button([^>]*?)className=\{`([^`]*?)`\}', r'<button\1className={`btn \2`}'),
]

for pattern, repl in btn_replacements:
    content = re.sub(pattern, repl, content)

# But we need to make sure we don't double-add if we run it multiple times, and maybe add btn-secondary to outline buttons.
# What are outline buttons? We can look for "border border-" inside button classes.
# But since this is a quick script, let's refine:
def btn_secondary_adder(match):
    prefix = match.group(1)
    cls_str = match.group(2)
    cls_str = cls_str.replace('btn ', '') # avoid duplicates if ran multiple times
    
    classes = 'btn ' + cls_str
    if 'border ' in cls_str or 'border-' in cls_str or 'hover:bg-opacity' in cls_str or 'ghost' in cls_str:
        classes += ' btn-secondary'
    return f'<button{prefix}className="{classes}"'

def btn_secondary_adder_backtick(match):
    prefix = match.group(1)
    cls_str = match.group(2)
    cls_str = cls_str.replace('btn ', '')
    classes = 'btn ' + cls_str
    if 'border ' in cls_str or 'border-' in cls_str:
        classes += ' btn-secondary'
    return f'<button{prefix}className={{`{classes}`}}'

# We'll just do simple replaces since we only run once
content = re.sub(r'<button([^>]*?)className="btn ([^"]*?border-[^"]*?)"', r'<button\1className="btn btn-secondary \2"', content)
content = re.sub(r'<button([^>]*?)className=\{`btn ([^`]*?border-[^`]*?)`\}', r'<button\1className={`btn btn-secondary \2`}', content)


# 5. Page Titles
# page-title
content = content.replace(
    '<h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-[#f0f4ff] leading-[1.05] mb-8">',
    '<h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-[#f0f4ff] leading-[1.05] mb-8 page-title">'
)
content = content.replace(
    '<h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#f0f4ff] leading-tight">',
    '<h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#f0f4ff] leading-tight page-title">'
)

# page-subtitle
content = content.replace(
    '<span className="italic font-normal text-[#8892a4] text-xl">',
    '<span className="italic font-normal text-[#8892a4] text-xl page-subtitle">'
)
content = content.replace(
    '<div className="text-nobel-gold font-bold text-xs tracking-[0.2em] uppercase mb-3">',
    '<div className="text-nobel-gold font-bold text-xs tracking-[0.2em] uppercase mb-3 page-subtitle">'
)


with open('App.tsx', 'w') as f:
    f.write(content)

