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

  return (
    <div className="max-w-[68ch]">
      {blocks.map((block, index) => {
        if (block.type === "ul" || block.type === "ol") {
          const items = block.items.map((item, itemIndex) => (
            <li key={itemIndex} className="pl-1.5">
              {item}
            </li>
          ));

          return block.type === "ol" ? (
            <ol
              key={index}
              className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-skin-body marker:text-skin-olive sm:text-base"
            >
              {items}
            </ol>
          ) : (
            <ul
              key={index}
              className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-skin-body marker:text-skin-olive sm:text-base"
            >
              {items}
            </ul>
          );
        }

        if (block.type === "h2") {
          return (
            <h2
              key={index}
              className="mt-10 font-display text-2xl leading-snug text-skin-olive first:mt-0 sm:text-3xl"
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === "p") {
          return (
            <p key={index} className="mt-4 text-sm leading-relaxed text-skin-body sm:text-base">
              {block.text}
            </p>
          );
        }

        return null;
      })}
    </div>
  );
}
