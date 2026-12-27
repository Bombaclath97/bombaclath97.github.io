// Search bar in the header: live results under the input, no search page.
type Entry = { title: string; url: string; content: string };

const form = document.querySelector<HTMLFormElement>('.site-search');

if (form) {
    const input = form.querySelector('input')!;
    const box = form.querySelector<HTMLElement>('.site-search__results')!;
    let index: Promise<Entry[]> | null = null;

    const load = () => {
        index ??= fetch(form.dataset.index!)
            .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
            .catch((e) => { index = null; throw e; });
        return index;
    };

    // Lowercase without accents, keeping one output char per input char so offsets still match
    const fold = (s: string) => Array.from(s, (c) => c.normalize('NFD')[0].toLowerCase()[0]).join('');

    const highlight = (text: string, terms: string[]) => {
        const out = document.createDocumentFragment();
        const folded = fold(text);
        const chars = Array.from(text);
        let i = 0, plain = '';
        while (i < chars.length) {
            const term = terms.find((t) => folded.startsWith(t, i));
            if (!term) { plain += chars[i++]; continue; }
            out.append(plain);
            plain = '';
            const mark = document.createElement('mark');
            mark.textContent = chars.slice(i, i + term.length).join('');
            out.append(mark);
            i += term.length;
        }
        out.append(plain);
        return out;
    };

    const search = async () => {
        const query = input.value;
        const terms = fold(query).split(/\s+/).filter(Boolean);
        if (!terms.length) { box.hidden = true; box.replaceChildren(); return; }

        const entries = await load();
        if (query !== input.value) return;

        const hits = entries
            .map((e) => ({ e, title: fold(e.title), body: fold(e.content) }))
            .filter((h) => terms.every((t) => h.title.includes(t) || h.body.includes(t)))
            .sort((a, b) => Number(terms.some((t) => b.title.includes(t))) - Number(terms.some((t) => a.title.includes(t))))
            .slice(0, 8);

        const links = hits.map(({ e, body }) => {
            const a = document.createElement('a');
            a.href = e.url;
            const title = document.createElement('strong');
            title.append(highlight(e.title, terms));
            const start = Math.max(0, body.indexOf(terms[0]) - 40);
            const snippet = document.createElement('span');
            snippet.append(start ? '…' : '', highlight(Array.from(e.content).slice(start, start + 120).join(''), terms), '…');
            a.append(title, snippet);
            return a;
        });

        if (links.length) box.replaceChildren(...links);
        else {
            const empty = document.createElement('p');
            empty.textContent = form.dataset.empty!;
            box.replaceChildren(empty);
        }
        box.hidden = false;
    };

    input.addEventListener('input', search);
    input.addEventListener('focus', search);
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        box.querySelector('a')?.click();
    });
    form.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { box.hidden = true; input.focus(); return; }
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        e.preventDefault();
        const items: HTMLElement[] = [input, ...Array.from(box.querySelectorAll('a'))];
        const next = items.indexOf(document.activeElement as HTMLElement) + (e.key === 'ArrowDown' ? 1 : -1);
        items[(next + items.length) % items.length].focus();
    });
    form.addEventListener('focusout', (e) => {
        if (!form.contains(e.relatedTarget as Node)) box.hidden = true;
    });
}

// Header: hide while scrolling down, show again as soon as you scroll up.
let lastY = window.scrollY;
window.addEventListener('scroll', () => {
    const y = window.scrollY;
    // Ignore tiny movements, so it doesn't flicker
    if (Math.abs(y - lastY) < 8) return;
    document.body.classList.toggle('header-hidden', y > lastY && y > 100);
    lastY = y;
}, { passive: true });
