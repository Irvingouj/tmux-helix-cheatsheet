const DATA = [
  {
    tool: "tmux",
    sections: [
      {
        title: "Sessions",
        items: [
          ["tmux new -s name", "Create new named session"],
          ["tmux ls", "List all sessions"],
          ["tmux a -t name", "Attach to named session"],
          ["tmux a", "Attach to last session"],
          ["tmux kill-session -t name", "Kill named session"],
          ["tmux kill-server", "Kill entire tmux server"],
          ["C-b d", "Detach from session"],
          ["C-b $", "Rename current session"],
          ["C-b s", "Interactive session picker"],
          ["C-b (", "Switch to previous session"],
          ["C-b )", "Switch to next session"],
          ["C-b L", "Switch to last session"],
        ],
      },
      {
        title: "Windows (Tabs)",
        items: [
          ["C-b c", "Create new window"],
          ["C-b ,", "Rename current window"],
          ["C-b &", "Kill current window"],
          ["C-b n", "Next window"],
          ["C-b p", "Previous window"],
          ["C-b l", "Last active window"],
          ["C-b 0-9", "Jump to window by number"],
          ["C-b w", "Interactive window list"],
          ["C-b f", "Find window by name"],
          ["C-b .", "Move window to new index"],
          ["swap-window -t N", "Swap window to position N"],
          ["movew -r", "Renumber all windows"],
        ],
      },
      {
        title: "Panes (Splits)",
        items: [
          ["C-b %", "New pane — vertical split"],
          ['C-b "', "New pane — horizontal split"],
          ["C-b x", "Kill current pane"],
          ["C-b ← ↑ → ↓", "Move focus between panes"],
          ["C-b o", "Cycle to next pane"],
          ["C-b ;", "Go to last active pane"],
          ["C-b q", "Show pane numbers, press # to jump"],
          ["C-b z", "Zoom / unzoom pane (fullscreen toggle)"],
          ["C-b {", "Swap pane left / up"],
          ["C-b }", "Swap pane right / down"],
          ["C-b Space", "Cycle through pane layouts"],
          ["C-b !", "Break pane out into its own window"],
          ["C-b C-↑↓←→", "Resize pane by 1 cell"],
          ["C-b A-↑↓←→", "Resize pane by 5 cells"],
          ["join-pane -t N", "Send current pane to window N"],
          ["join-pane -s N", "Pull pane from window N here"],
        ],
      },
      {
        title: "Copy Mode (vi keys)",
        items: [
          ["C-b [", "Enter copy mode"],
          ["q", "Exit copy mode"],
          ["/ or ?", "Search forward / backward"],
          ["n / N", "Next / prev search match"],
          ["Space", "Start selection"],
          ["Enter", "Copy selection & exit"],
          ["C-b ]", "Paste from buffer"],
          ["v", "Toggle rectangle selection"],
          ["H M L", "Jump to top / middle / bottom"],
          ["g / G", "Jump to start / end of scrollback"],
        ],
      },
      {
        title: "Resize & Layout",
        items: [
          ["C-b A-1", "Even horizontal layout"],
          ["C-b A-2", "Even vertical layout"],
          ["C-b A-3", "Main horizontal layout"],
          ["C-b A-4", "Main vertical layout"],
          ["C-b A-5", "Tiled layout"],
          ["C-b Space", "Next layout"],
          ["resize-pane -D N", "Resize pane down N rows"],
          ["resize-pane -U N", "Resize pane up N rows"],
        ],
      },
      {
        title: "Command & Config",
        items: [
          ["C-b :", "Open tmux command prompt"],
          ["C-b ?", "Show all key bindings"],
          ["C-b t", "Show clock"],
          ["source ~/.tmux.conf", "Reload tmux config"],
          ["set -g mouse on", "Enable mouse support"],
          ["setw -g mode-keys vi", "Use vi keys in copy mode"],
          ["list-keys", "List all bound keys"],
          ["display-message", "Show status info"],
          ["set -g prefix C-a", "Change prefix to C-a"],
        ],
      },
    ],
  },
  {
    tool: "helix",
    sections: [
      {
        title: "Movement",
        items: [
          ["h j k l", "Left / Down / Up / Right"],
          ["w / W", "Next word / WORD start"],
          ["b / B", "Prev word / WORD start"],
          ["e / E", "Next word / WORD end"],
          ["f char", "Jump to next char"],
          ["F char", "Jump to prev char"],
          ["t / T char", "Jump till before char forward / back"],
          ["gh / 0", "Go to line start"],
          ["gl / $", "Go to line end"],
          ["gs", "Go to first non-blank char on line"],
          ["gg", "Go to file start"],
          ["ge", "Go to file end"],
          ["{ / }", "Prev / next paragraph"],
          ["( / )", "Prev / next function boundary"],
          ["C-d / C-u", "Half-page scroll down / up"],
          ["C-f / C-b", "Full-page scroll down / up"],
          ["zz / zt / zb", "Center / top / bottom cursor on screen"],
          [": N", "Go to line number N"],
          ["C-o / C-i", "Jump back / forward in jumplist"],
          ["C-s", "Save current position to jumplist"],
        ],
      },
      {
        title: "Selection",
        items: [
          ["v", "Enter / exit select (visual) mode"],
          ["x", "Select current line"],
          ["X", "Extend selection to full line"],
          ["%", "Select entire file"],
          ["s", "Regex select matches in selection"],
          ["S", "Split selection by regex"],
          ["K", "Keep selections matching regex"],
          ["A-K", "Remove selections matching regex"],
          [",", "Keep only primary selection"],
          ["A-,", "Remove primary selection"],
          ["C", "Copy selection to line below"],
          ["A-c", "Copy selection to line above"],
          ["A-s", "Split selection on newlines"],
          ["&", "Align all selections"],
          ["_", "Trim whitespace from selection"],
          ["A-;", "Flip selection cursor direction"],
          [";", "Collapse selection to single cursor"],
        ],
      },
      {
        title: "Search",
        items: [
          ["/", "Search forward (regex)"],
          ["?", "Search backward (regex)"],
          ["n / N", "Next / prev search match"],
          ["*", "Search current word under cursor"],
          ["SPC /", "Global search across project (grep)"],
        ],
      },
      {
        title: "Insert & Edit",
        items: [
          ["i", "Insert before cursor"],
          ["a", "Insert after cursor"],
          ["I", "Insert at line start"],
          ["A", "Insert at line end"],
          ["o", "Open new line below & insert"],
          ["O", "Open new line above & insert"],
          ["d", "Delete selection"],
          ["c", "Change (delete & enter insert)"],
          ["r char", "Replace all selected chars with char"],
          ["R", "Enter replace mode"],
          ["~", "Toggle case of selection"],
          ["`", "Set selection to lowercase"],
          ["A-`", "Set selection to uppercase"],
          ["J", "Join selected lines into one"],
          ["> / <", "Indent / dedent selection"],
          ["=", "Auto-format selection (LSP)"],
          ["C-a / C-x", "Increment / decrement number"],
          ["SPC c", "Toggle line comment"],
        ],
      },
      {
        title: "Yank, Paste & Registers",
        items: [
          ["y", "Yank (copy) selection"],
          ["p", "Paste after cursor"],
          ["P", "Paste before cursor"],
          ["SPC y", "Yank to system clipboard"],
          ["SPC p", "Paste from system clipboard"],
          ["SPC R", "Replace selection from clipboard"],
          ['"x y', "Yank into named register x"],
          ['"x p', "Paste from named register x"],
        ],
      },
      {
        title: "Undo, Redo & Macros",
        items: [
          ["u", "Undo"],
          ["U", "Redo"],
          ["A-u", "Move backward in undo tree"],
          ["A-U", "Move forward in undo tree"],
          ["Q", "Start / stop recording macro"],
          ["q", "Play last recorded macro"],
        ],
      },
      {
        title: "Space Menu (SPC)",
        items: [
          ["SPC f", "File picker (project root)"],
          ["SPC F", "File picker (cwd)"],
          ["SPC b", "Buffer picker"],
          ["SPC j", "Jumplist picker"],
          ["SPC s", "Symbol picker (current buffer)"],
          ["SPC S", "Symbol picker (workspace)"],
          ["SPC a", "Perform code action (LSP)"],
          ["SPC r", "Rename symbol (LSP)"],
          ["SPC d", "Diagnostics for current buffer"],
          ["SPC D", "Diagnostics for workspace"],
          ["SPC /", "Global search (grep across files)"],
          ["SPC k", "Show hover info / docs"],
          ["SPC h", "Select all references to symbol"],
          ["SPC '", "Re-open last used picker"],
          ["SPC ?", "Command palette"],
          ["SPC w", "Enter window mode (same as C-w)"],
        ],
      },
      {
        title: "Goto (g prefix)",
        items: [
          ["gd", "Go to definition"],
          ["gD", "Go to declaration"],
          ["gy", "Go to type definition"],
          ["gr", "Go to references"],
          ["gi", "Go to implementation"],
          ["ga", "Go to last accessed buffer"],
          ["gm", "Go to last modified buffer"],
          ["gn", "Go to next buffer"],
          ["gp", "Go to prev buffer"],
          ["g.", "Go to last change in file"],
          ["gw", "Go to word (select matching)"],
        ],
      },
      {
        title: "Match & Surround (m)",
        items: [
          ["mm", "Jump to matching bracket"],
          ["ms char", "Add surround (e.g. ms( or ms\")"],
          ["mr old new", "Replace surround (e.g. mr([ )"],
          ["md char", "Delete surround (e.g. md\" )"],
          ["ma obj", "Select around textobject"],
          ["mi obj", "Select inside textobject"],
        ],
      },
      {
        title: "Textobjects (for mi / ma)",
        items: [
          ["w / W", "Word / WORD"],
          ["( ) b", "Parentheses block"],
          ["[ ]", "Bracket block"],
          ["{ } B", "Brace block"],
          ["< >", "Angle bracket block"],
          ['" `', "Quoted string"],
          ["f", "Function body"],
          ["c", "Class / type body"],
          ["a", "Argument / parameter"],
          ["t", "Test body"],
          ["p", "Paragraph"],
          ["m", "Comment block"],
        ],
      },
      {
        title: "Window Splits (C-w)",
        items: [
          ["C-w v", "Open vertical split"],
          ["C-w s", "Open horizontal split"],
          ["C-w h/j/k/l", "Focus split left/down/up/right"],
          ["C-w q", "Close current split"],
          ["C-w o", "Close all other splits"],
          ["C-w H/J/K/L", "Swap split in direction"],
          ["C-w f", "Open file under cursor in split"],
        ],
      },
      {
        title: "Commands (:)",
        items: [
          [":w", "Save current file"],
          [":w path", "Save to specific path"],
          [":q", "Quit (fail if unsaved changes)"],
          [":q!", "Force quit, discard changes"],
          [":wq / :x", "Save and quit"],
          [":o path", "Open file at path"],
          [":new", "Create new scratch buffer"],
          [":bc", "Close current buffer"],
          [":bc!", "Force close buffer (discard changes)"],
          [":bn / :bp", "Switch to next / prev buffer"],
          [":sh cmd", "Run shell command"],
          [":pipe cmd", "Pipe selection through shell cmd"],
          [":pipe-to cmd", "Pipe selection to cmd (no replace)"],
          [":insert-output cmd", "Insert shell cmd output at cursor"],
          [":sort", "Sort selected lines"],
          [":reflow", "Hard-wrap text to textwidth"],
          [":set opt val", "Set a config option"],
          [":theme name", "Switch color theme"],
          [":config-open", "Open config.toml for editing"],
          [":config-reload", "Reload config without restart"],
          [":log-open", "Open helix log file"],
          [":tutor", "Launch built-in tutorial"],
          [":hsplit / :vsplit", "Open horizontal / vertical split"],
          [":reload", "Reload current file from disk"],
          [":reload-all", "Reload all open buffers from disk"],
        ],
      },
    ],
  },
];

function fuzzyMatch(text, query) {
  const t = text.toLowerCase(), q = query.toLowerCase();
  let qi = 0;
  const indices = [];
  for (let i = 0; i < t.length && qi < q.length; i++) {
    if (t[i] === q[qi]) { indices.push(i); qi++; }
  }
  if (qi !== q.length) return null;
  let score = indices.length * 10;
  for (let i = 1; i < indices.length; i++) if (indices[i] === indices[i-1]+1) score += 5;
  if (indices[0] === 0) score += 8;
  return { score, indices };
}

function highlight(text, indices) {
  if (!indices?.length) return escapeHtml(text);
  const s = new Set(indices);
  return text.split("").map((c, i) =>
    s.has(i) ? `<mark>${escapeHtml(c)}</mark>` : escapeHtml(c)
  ).join("");
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

let currentTab = 'all';
let currentQuery = '';

const searchInput = document.getElementById('search');
const clearBtn = document.getElementById('clear');
const countEl = document.getElementById('count');
const cardsEl = document.getElementById('cards');
const themeToggle = document.getElementById('theme-toggle');
const tabs = document.querySelectorAll('.tab');

function render() {
  const tools = currentTab === 'all' ? DATA : DATA.filter(d => d.tool === currentTab);
  let total = 0;
  let html = '';

  if (!currentQuery.trim()) {
    for (const tg of tools) {
      for (const sec of tg.sections) {
        html += renderCard(tg.tool, sec, sec.items.map(([key, desc]) => ({ key, desc, ki: [], di: [] })));
        total += sec.items.length;
      }
    }
  } else {
    for (const tg of tools) {
      for (const sec of tg.sections) {
        const matched = sec.items.map(([key, desc]) => {
          const m = fuzzyMatch(`${key} ${desc}`, currentQuery);
          if (!m) return null;
          return {
            key, desc, score: m.score,
            ki: fuzzyMatch(key, currentQuery)?.indices || [],
            di: fuzzyMatch(desc, currentQuery)?.indices || []
          };
        }).filter(Boolean).sort((a, b) => b.score - a.score);

        if (matched.length) {
          html += renderCard(tg.tool, sec, matched);
          total += matched.length;
        }
      }
    }
  }

  if (!html) {
    html = `<div class="no-results">no matches for "${escapeHtml(currentQuery)}"</div>`;
  }

  cardsEl.innerHTML = html;
  countEl.textContent = currentQuery ? total : '';
  clearBtn.style.display = currentQuery ? 'block' : 'none';
}

function renderCard(tool, sec, items) {
  return `
    <div class="card">
      <div class="card-header">
        <span class="card-title">${escapeHtml(sec.title)}</span>
        <span class="tag ${tool}">${tool}</span>
      </div>
      <table>
        <tbody>
          ${items.map(item => `
            <tr>
              <td>${highlight(item.key, item.ki)}</td>
              <td>${highlight(item.desc, item.di)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

searchInput.addEventListener('input', (e) => {
  currentQuery = e.target.value;
  render();
});

clearBtn.addEventListener('click', () => {
  currentQuery = '';
  searchInput.value = '';
  render();
  searchInput.blur();
});

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentTab = tab.dataset.tab;
    render();
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== searchInput) {
    e.preventDefault();
    searchInput.focus();
  }
  if (e.key === 'Escape') {
    currentQuery = '';
    searchInput.value = '';
    render();
    searchInput.blur();
  }
});

// Theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light' || (!savedTheme && window.matchMedia('(prefers-color-scheme: light)').matches)) {
  document.documentElement.classList.add('light');
}

themeToggle.addEventListener('click', () => {
  const isLight = document.documentElement.classList.toggle('light');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Initial render
searchInput.focus();
render();
