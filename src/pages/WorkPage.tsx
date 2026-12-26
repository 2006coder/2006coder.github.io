import { LanceAffiliation } from "../components/LanceAffiliation";
import { Link } from "../components/Link";
import robot from "../assets/nyx-v.jpg";
import calibration from "../assets/robotics/calibration.webp";
import library from "../assets/earlham-library.webp";
import librechat from "../assets/sysadmin/librechat-gemma.webp";
import network from "../assets/sysadmin/network.svg?no-inline";
import enzyme from "../assets/carbonic-anhydrase.webp";
import ieee from "../assets/papers/ieee-xplore.webp?no-inline";
import acl from "../assets/papers/acl.webp";
import definitions from "../assets/papers/definitions.webp";
import prosody from "../assets/papers/prosody.webp";

const papers = [
  {
    id: "acl-publication",
    preview: acl,
    title:
      "A Two-Stage AI System for Interpretable ACL Tear Screening in Connected Health Environments",
    venue: "IEEE/ACM CHASE",
    date: "August 2026",
    authorship: "First author",
    document: "11668005",
    doi: "10.1109/CHASE69719.2026.00093",
    summary:
      "I built a 2.5D ResNet50 classifier that combines seven MRI slices using learned attention and max pooling. Each slice contributes three channels for intensity, Frangi vesselness, and local variance. On a held-out set of 30 patients, the model achieved an AUC of 0.848, compared with 0.719 for the baseline. I presented the work at the University of Pittsburgh.",
  },
  {
    id: "definitions-publication",
    preview: definitions,
    title: "Word Definitions from Large Language Models",
    venue: "IEEE ICSC",
    date: "February 3, 2025",
    authorship: "First author",
    document: "11036288",
    doi: "10.1109/ICSC64641.2025.00028",
    arxiv: "2311.06362",
    preprint: "November 10, 2023",
    summary:
      "I compared ChatGPT’s definitions with entries from three published dictionaries and found comparable accuracy. On rare words, definitions derived from ChatGPT embeddings retained accuracy better than those from GloVe and FastText.",
  },
  {
    id: "prosody-publication",
    preview: prosody,
    title: "Prosody Analysis of Audiobooks",
    venue: "IEEE ICSC",
    date: "February 3, 2025",
    authorship: "Second author",
    document: "11036320",
    doi: "10.1109/ICSC64641.2025.00036",
    arxiv: "2310.06930",
    preprint: "October 10, 2023",
    summary:
      "We aligned 93 books with their audiobook recordings to study how text predicts pitch, volume, and speaking rate. Across 24 evaluation books, our predictions tracked human narration more closely than a commercial text-to-speech system for pitch in 22 books and volume in 23.",
  },
];

export function WorkPage() {
  return (
    <section id="work" className="border-t border-zinc-300 pt-8 md:pt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <h2 className="text-[clamp(1.875rem,8vw,2.25rem)] md:text-[clamp(2.5rem,7vw,4rem)] font-medium leading-tight tracking-[-0.035em]">
          Work &amp; research
        </h2>
        <Link href="#publications" className="text-lg md:text-2xl">
          Three IEEE publications
        </Link>
      </div>
      <article id="lance" className="work-entry">
        <header>
          <h3>
            <Link variant="title" href="/lance">
              LANCE-7R: predicting enzyme kinetics
            </Link>
          </h3>
          <LanceAffiliation />
        </header>
        <figure>
          <Link href="/lance#structure">
            <img
              src={enzyme}
              alt="Explore human carbonic anhydrase II with carbon dioxide in its active site"
              width="960"
              height="960"
              loading="lazy"
              decoding="async"
              className="mx-auto w-full max-w-[24rem] mix-blend-multiply lg:max-w-none"
            />
          </Link>
          <figcaption className="work-meta mt-4">
            Human carbonic anhydrase II with CO₂ bound near zinc (gold). All 260 residues in the
            CatPred-DB sequence match the sequence deposited in{" "}
            <Link newTab href="https://www.rcsb.org/structure/3D92">
              PDB 3D92
            </Link>
            .
          </figcaption>
        </figure>
        <div className="space-y-5">
          <p>
            I built a 22.53M-parameter PyTorch model that learns a shared latent representation to
            predict enzyme turnover, Michaelis constants, and inhibition constants.
            Molecule-conditioned cross-attention connects frozen ESM++ protein embeddings with RDKit
            molecular graphs encoded by a directed message-passing network.
          </p>
          <p>
            I used two auxiliary Joint-Embedding Predictive Architecture (JEPA) objectives to train
            separate binding and reaction pathways. The reaction pathway predicts how a reactant’s
            representation shifts toward its product in latent space. Inference requires no product
            data.
          </p>
          <p>
            Predicting inhibition constants could help prioritize compounds for drug discovery. On
            1,193 held-out inhibition measurements,{" "}
            <span className="whitespace-nowrap">LANCE-7R</span> reduced mean absolute error on the
            log₁₀ scale by 8.9% compared with our retrained version of{" "}
            <Link newTab href="https://www.nature.com/articles/s41467-025-57215-9">
              CatPred
            </Link>
            , a model published in Nature Communications in 2025.
          </p>
          <p>
            <Link href="/lance">Architecture, benchmarks, and training on NCSA Delta</Link>
          </p>
        </div>
      </article>
      <section
        id="publications"
        aria-labelledby="papers-heading"
        className="border-t border-zinc-300 pt-8 md:pt-10"
      >
        <h3
          id="papers-heading"
          className="text-[clamp(1.5rem,6.5vw,1.875rem)] font-medium leading-tight tracking-tight md:text-[2.5rem]"
        >
          I’ve published three IEEE papers, two as first author.
        </h3>
        {papers.map((paper) => {
          const href = `https://ieeexplore.ieee.org/document/${paper.document}`;
          return (
            <article key={paper.id} id={paper.id} className="work-entry">
              <header>
                <h4>
                  <Link variant="title" newTab href={href}>
                    {paper.title}
                  </Link>
                </h4>
                <p className="mt-3 text-ink">{paper.venue}</p>
                <p className="work-meta">
                  <strong className="font-semibold">{paper.authorship}</strong>, {paper.date}
                </p>
              </header>
              <figure>
                <Link
                  newTab
                  href={href}
                  className="block border border-zinc-300 hover:border-accent"
                >
                  <img
                    src={ieee}
                    width="1240"
                    height="166"
                    alt="IEEE Xplore"
                    loading="lazy"
                    className="w-full"
                  />
                  <img
                    src={paper.preview}
                    alt={`${paper.preprint ? "Preprint" : "Manuscript"} preview of ${paper.title}`}
                    width="1350"
                    height="990"
                    loading="lazy"
                    decoding="async"
                    className="w-full"
                  />
                </Link>
              </figure>
              <div className="space-y-4">
                <p>{paper.summary}</p>
                <p className="work-meta">
                  <Link newTab className="wrap-anywhere" href={`https://doi.org/${paper.doi}`}>
                    DOI: {paper.doi}
                  </Link>
                </p>
                {paper.preprint && (
                  <p className="work-meta">
                    <Link newTab href={`https://arxiv.org/abs/${paper.arxiv}`}>
                      arXiv preprint
                    </Link>{" "}
                    first posted {paper.preprint}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </section>
      <article id="librechat" className="work-entry">
        <header>
          <h3>
            <Link variant="title" href="/librechat">
              LibreChat and multi-GPU inference
            </Link>
          </h3>
          <p className="work-meta mt-3">
            Primary maintainer, Earlham College ITS &amp; System Administration
          </p>
        </header>
        <figure>
          <Link href={librechat} className="block border border-rule hover:border-accent">
            <img
              src={librechat}
              width="1280"
              height="742"
              loading="lazy"
              decoding="async"
              alt="Enlarge the Earlham College LibreChat interface with Gemma 4 26B selected"
            />
          </Link>
          <figcaption className="work-meta mt-3">
            Earlham’s LibreChat interface with model settings and the daily usage budget.
          </figcaption>
        </figure>
        <div className="space-y-5">
          <p>
            I run the LLM inference service behind{" "}
            <Link href="https://chat.cluster.earlham.edu">Earlham’s LibreChat</Link>, an internal
            beta with about 150 daily users. I migrated inference from Ollama to llama.cpp
            across two Linux servers with four NVIDIA RTX A5000 GPUs.
          </p>
          <p>
            To serve 80-billion-parameter models, I kept the weights in GPU memory and
            moved quantized key-value caches to system RAM. I expanded local context
            windows to as many as 131,072 tokens.
          </p>
          <p>
            I configured LiteLLM for load balancing and automatic failover. In a test
            with eight concurrent requests, each server handled four. I then verified
            that requests still completed with one server offline.
          </p>
          <p>
            I built self-service key management for an OpenAI-compatible API and
            sandboxed workspaces where coding agents can execute Python. I also
            integrated retrieval-augmented generation (RAG) with Ollama embeddings
            and added OCR for scanned PDFs through the Model Context Protocol (MCP).
          </p>
          <Link href="/librechat">Model serving, API design, and agent isolation</Link>
        </div>
      </article>
      <article id="sysadmin" className="work-entry">
        <header>
          <h3>
            <Link variant="title" href="/sysadmin">
              High-performance computing at Earlham
            </Link>
          </h3>
          <p className="work-meta mt-3">Student systems administrator since February 2025</p>
        </header>
        <figure>
          <Link href="/sysadmin">
            <img
              src={network}
              width="640"
              height="460"
              className="w-full"
              loading="lazy"
              decoding="async"
              alt="Systems administration overview, illustrated by three server stacks connected to a switch"
            />
          </Link>
        </figure>
        <div className="space-y-5">
          <p>
            I administer Linux systems for Earlham’s research labs. On the Faraday
            GPU cluster, I traced a missing GPU allocation to the way JupyterHub
            submitted jobs to Slurm. I fixed the batch directive and verified the
            repair by running a PyTorch CUDA operation on an RTX A5000.
          </p>
          <p>
            I built separate CUDA 12.4 environments for PyTorch and TensorFlow and
            registered them as Jupyter kernels. Students can switch frameworks
            without reinstalling dependencies.
          </p>
          <p>
            I traced Git write failures to an NFS re-export and switched three compute
            nodes to direct NFS 4.2 mounts. Fresh clones and full Git integrity checks
            passed on all three. I also tested ten on-demand mounts across three
            systems so an unavailable file server wouldn’t stall startup.
          </p>
          <p>
            I automated wildcard TLS certificate renewal with Certbot and authenticated
            RFC 2136 DNS updates. After a GitLab upgrade, I restored Web IDE isolation
            and verified that editor assets loaded only from the dedicated extension host.
          </p>
          <Link href="/sysadmin">GPU scheduling, network storage, and systems administration</Link>
        </div>
      </article>
      <article id="teaching" className="work-entry">
        <header>
          <h3>Tutoring &amp; teaching</h3>
          <p className="work-meta mt-3">Earlham College, physics and mathematics</p>
        </header>
        <figure>
          <img
            src={library}
            width="840"
            height="553"
            loading="lazy"
            decoding="async"
            className="w-full"
            alt="Sunlit paths and flowering trees seen from study desks inside Earlham College Library"
          />
          <figcaption className="work-meta mt-3">Earlham College Library</figcaption>
        </figure>
        <div className="space-y-5">
          <p>
            Since September 2026, I’ve tutored students in Calculus B and both versions of
            Electromagnetism, Waves and Optics (PHYS 230 and the calculus-based PHYS 235).
          </p>
          <p>
            I hold tutoring hours on Wednesdays from 7 to 9 p.m. I help students interpret equations
            and apply them to course problems. I previously worked as a Calculus A teaching
            assistant through May 2026.
          </p>
        </div>
      </article>
      <article id="robotics" className="work-entry">
        <header>
          <h3>
            <Link variant="title" href="/sfm">
              From cameras to robot-ready scenes
            </Link>
          </h3>
          <p className="work-meta mt-3">
            Perception and Robotics Group,{" "}
            <strong className="font-semibold">University of Maryland</strong>, Summer 2025
          </p>
        </header>
        <figure>
          <Link href={calibration}>
            <img
              src={calibration}
              width="960"
              height="720"
              loading="lazy"
              decoding="async"
              className="w-full"
              alt="Enlarge the camera calibration plots comparing detected and reprojected points and showing error by square size"
            />
          </Link>
          <figcaption className="work-meta mt-3">
            Camera calibration. The lowest reprojection error in this test occurred at a square size
            of 25 mm.
          </figcaption>
        </figure>
        <div className="space-y-5">
          <p>
            Working with Professor Yiannis Aloimonos and Pavan Mantripragada, I implemented Gaussian
            filters, image derivatives, and edge detection from scratch. I then explored structure
            from motion (SfM), COLMAP, Gaussian splatting, and RLBench.
          </p>
          <p>
            During reconstruction, I found that rotating the camera in place gave me too little
            parallax to recover depth. Moving the camera between exposures gave me the change in
            viewpoint I needed.
          </p>
          <p>
            My write-up derives the 3 × 3 fundamental matrix from at least eight independent point
            correspondences. I show how singular value decomposition first finds a unit-length
            least-squares solution and then enforces the rank-two constraint required by epipolar
            geometry.
          </p>
          <Link href="/sfm">Read my full SfM derivation and SVD proof</Link>
        </div>
      </article>
      <article id="nyx" className="work-entry">
        <h3>NYX-V quadruped</h3>
        <figure>
          <Link
            href="https://www.youtube.com/watch?v=fpvw82l82EE"
            newTab
            variant="media"
            className="group block"
          >
            <span className="flex items-center gap-3 bg-slate-950 px-4 py-3 text-lg font-medium text-white group-hover:bg-slate-800">
              <svg viewBox="0 0 32 22" width="32" height="22" aria-hidden="true">
                <rect width="32" height="22" rx="5" className="fill-red-600" />
                <path d="M13 6v10l9-5Z" fill="currentColor" />
              </svg>
              Watch on YouTube
            </span>
            <img
              src={robot}
              width="480"
              height="270"
              loading="lazy"
              decoding="async"
              className="w-full"
              alt="Bach’s NYX-V quadruped robot with its 3D-printed frame, motors, and electronics"
            />
          </Link>
        </figure>
        <div className="space-y-5">
          <p>
            I built a 12-degree-of-freedom quadruped with a custom 3D-printed chassis and an ESP32
            controller. The firmware uses C++ and FreeRTOS to separate Wi-Fi and inverse kinematics
            across the ESP32’s two cores.
          </p>
          <p>
            The inverse kinematics solver converts the desired position of each foot into joint
            angles for the leg motors.
          </p>
        </div>
      </article>
    </section>
  );
}
