import type { PostBlock } from "@/content/posts";

export default function PostBody({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div className="prose-post">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return <h2 key={i}>{block.text}</h2>;
          case "ul":
            return (
              <ul key={i}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "quote":
            return <blockquote key={i}>{block.text}</blockquote>;
          case "code":
            return (
              <pre key={i} data-lang={block.lang}>
                <code>{block.code}</code>
              </pre>
            );
          default:
            return <p key={i}>{block.text}</p>;
        }
      })}
    </div>
  );
}
