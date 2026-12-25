import { setupAnimation } from "../animation";
import displacement from "../assets/lance/displacement.svg?raw";
import attention from "../assets/lance/cross-attention.svg?raw";
import { Link } from "./Link";

const scenes = [
  {
    title: "JEPA latent space",
    image: displacement,
    alt: "A 3D view of latent displacement, the product target minus the reactant in 512 dimensions.",
    blocks: [
      ["pred = F.normalize(pred, dim=-1)"],
      ["tgt = F.normalize(tgt, dim=-1)"],
      [
        "",
        "logits = (",
        "    pred @ tgt.transpose(0, 1)",
        "    / float(temperature)",
        ")",
      ],
    ],
  },
  {
    title: "Cross-attention",
    image: attention,
    alt: "Four molecular queries attend to protein residues. Each head applies softmax to query-key scores divided by the square root of 64.",
    blocks: [
      [
        "gate = torch.sigmoid(",
        "    self.task_gate_logit[task_idx]",
        ").unsqueeze(-1)",
      ],
      ["interface_update = gate * interface_update"],
      [
        "interface_context = self.context_norm(",
        "    enzyme_context + interface_update",
        ")",
      ],
    ],
  },
];

function highlightOperations(lines: string[]) {
  const parts = lines.join("\n").split(/\b(normalize|transpose|sigmoid|context_norm)\b/);
  return parts.map((part, index) =>
    index % 2 === 1 ? <span key={index} className="text-accent">{part}</span> : part,
  );
}

export function LanceMotion() {
  return (
    <figure ref={setupAnimation} className="lance-motion">
      <div className="track">
        {scenes.map(({ title, image, alt, blocks }) => (
          <div key={title}>
            <img
              src={`data:image/svg+xml,${encodeURIComponent(image)}`}
              width="520"
              height="248"
              alt={alt}
            />
            <code>
              {blocks.map((lines, index) => (
                <span key={index}>{highlightOperations(lines)}</span>
              ))}
            </code>
          </div>
        ))}
      </div>
      <figcaption>
        <Link href="#lance" variant="secondary">LANCE-7R</Link>
        <span className="track" aria-hidden="true">
          {scenes.map(({ title }) => (
            <span key={title}>
              {title} <span className="diagram-note">schematic</span>
            </span>
          ))}
        </span>
        <button type="button" hidden aria-label="Pause animation">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
            <path d="M6 4l14 8-14 8z" />
          </svg>
        </button>
      </figcaption>
    </figure>
  );
}
