type Block =
  | { type: "h2" | "p"; text: string }
  | { type: "ul" | "ol"; items: string[] };

/**
 * Markup sengaja minimal: "## " untuk subjudul, "- " untuk daftar butir,
 * "1. " untuk daftar bernomor, dan baris kosong sebagai pemisah paragraf.
 */
function parseContent(content: string): Block[] {
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  let list: { type: "ul" | "ol"; items: string[] } | null = null;

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    blocks.push({ type: "p", text: paragraph.join(" ") });
    paragraph = [];
  };

  const flushList = () => {
    if (!list) return;
    blocks.push(list);
    list = null;
  };

  for (const raw of content.split(/\r?\n/)) {
    const line = raw.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (line.startsWith("## ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "h2", text: line.slice(3) });
      continue;
    }

    const bullet = line.match(/^[-*]\s+(.*)$/);
    if (bullet) {
      flushParagraph();
      if (list?.type !== "ul") {
        flushList();
        list = { type: "ul", items: [] };
      }
      list.items.push(bullet[1]);
      continue;
    }

    const numbered = line.match(/^\d+\.\s+(.*)$/);
    if (numbered) {
      flushParagraph();
      if (list?.type !== "ol") {
        flushList();
        list = { type: "ol", items: [] };
      }
      list.items.push(numbered[1]);
      continue;
    }

    flushList();
    paragraph.push(line);
  }

  flushParagraph();
  flushList();
  return blocks;
}

export default function ArticleBody({ content }: { content: string }) {
  const blocks = parseContent(content);
  const leadIndex = blocks.findIndex((block) => block.type === "p");

  return (
    <div className="max-w-[64ch]">
      {blocks.map((block, index) => {
        if (block.type === "ul" || block.type === "ol") {
          const ordered = block.type === "ol";

          return ordered ? (
            <ol key={index} className="mt-6 list-none border-t border-skin-line">
              {block.items.map((item, itemIndex) => (
                <li
                  key={itemIndex}
                  className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 border-b border-skin-line py-4"
                >
                  <span
                    aria-hidden="true"
                    className="font-display text-lg leading-7 italic text-skin-olive"
                  >
                    {String(itemIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base leading-7 text-skin-body">{item}</span>
                </li>
              ))}
            </ol>
          ) : (
            <ul key={index} className="mt-6 list-none border-t border-skin-line">
              {block.items.map((item, itemIndex) => (
                <li
                  key={itemIndex}
                  className="relative border-b border-skin-line py-3.5 pl-5 text-base leading-7 text-skin-body before:absolute before:top-[1.55rem] before:left-0 before:size-1 before:rounded-full before:bg-skin-olive/60"
                >
                  {item}
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "h2") {
          return (
            <h2
              key={index}
              className="mt-12 border-t border-skin-line pt-5 font-display text-[1.7rem] leading-[1.15] tracking-[-0.01em] text-skin-olive first:mt-0 first:border-t-0 first:pt-0 sm:text-4xl"
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === "p") {
          if (index === leadIndex) {
            return (
              <p
                key={index}
                className="font-display text-[1.55rem] leading-[1.45] text-pretty text-skin-ink first-letter:float-left first-letter:mr-3 first-letter:text-[4.5rem] first-letter:leading-[0.9] first-letter:text-skin-olive sm:text-[1.75rem] sm:first-letter:text-[5rem]"
              >
                {block.text}
              </p>
            );
          }

          return (
            <p key={index} className="mt-5 text-base leading-[1.85] text-pretty text-skin-body">
              {block.text}
            </p>
          );
        }

        return null;
      })}
    </div>
  );
}
