import { title, heading, meta } from "../styles";
import { Link } from "../components/Link";
import librechat from "../assets/sysadmin/librechat.webp";

export function LibreChatPage() {
  return (
    <>
      <Link href="/#librechat">Back to LibreChat overview</Link>
      <h1 className={title}>LibreChat for Earlham College ITS</h1>
      <p className={meta}>Primary maintainer since fall 2025</p>
      <p className="mb-6">
        About 150 people use{" "}
        <Link href="https://chat.cluster.earlham.edu">Earlham’s LibreChat deployment</Link>{" "}
        each day. Students sign in with their college account and can run a model with 80 billion
        parameters from a laptop without a dedicated GPU.
      </p>
      <p>
        I work with Earlham ITS and the System Administration team to run the internal beta.
        My responsibilities span the GPU inference servers, the developer API, and the
        tools students use inside a chat. Two teammates also contribute.
      </p>
      <figure className="my-9">
        <Link href={librechat}>
          <img
            src={librechat}
            width="1800"
            height="1089"
            alt="Earlham LibreChat with a local model selected."
          />
        </Link>
        <figcaption className={meta}>
          The student interface in September 2026, before the local inference migration.
        </figcaption>
      </figure>

      <h2 className={heading}>Serving large models on four GPUs</h2>
      <p className="mb-6">
        Loading models from shared storage took anywhere from one to seven minutes. I moved
        inference from Ollama to llama.cpp and staged the GGUF weights and vision projectors
        on each node’s local disk. I preloaded Gemma 4 26B and configured idle models to
        unload when another model needed the memory.
      </p>
      <p className="mb-6">
        In tests after the migration, a cold request to an 80B model completed in about
        69 seconds. Switching to Qwen 27B took about 16 seconds.
      </p>
      <p className="mb-6">
        Each server has two NVIDIA RTX A5000 GPUs. For the two 80B models, I kept the
        weights in GPU memory and moved the quantized key-value caches to system RAM.
        A 48/52 split of the model layers across the GPUs left room for compute buffers.
        Each server handles one request at a time for an 80B model and two for smaller models.
      </p>
      <p>
        I put LiteLLM in front of both servers for load balancing and failover. I sent
        eight requests in parallel and confirmed that each server handled four. I then
        verified that requests still completed with one server unavailable.
      </p>

      <h2 className={heading}>An OpenAI-compatible API for students</h2>
      <p className="mb-6">
        I built a page in LibreChat where students can issue API keys, choose which models
        each key can access, set expiration dates, and revoke access. I added an
        administrator CLI and verified the full workflow by connecting OpenCode from a
        separate machine.
      </p>
      <p>
        The service displays each secret once and verifies ownership on the server.
        Each account can have ten keys. Each key allows up to 300 requests per minute
        and four concurrent requests. I documented the setup in a written guide and
        a short desktop walkthrough.
      </p>

      <h2 className={heading}>Private workspaces for coding agents</h2>
      <p className="mb-6">
        I restored tool calling for local models and built a workspace where agents can
        edit files and execute code in Conda environments. Each user gets a separate
        filesystem identity and 15 GiB of storage. The runner has no network access,
        mounts system files and shared ML environments read-only, and stops commands
        after 120 seconds. Temporary workspaces expire after 24 hours.
      </p>
      <p className="mb-6">
        I added layout-aware PDF extraction and Tesseract OCR to the workspace’s Model
        Context Protocol (MCP) tools. I tested file access from the owner’s account,
        another account, and an anonymous session. Only the owner could read the files.
      </p>
      <p>
        I also integrated retrieval-augmented generation with Ollama embeddings and
        connected web search to Firecrawl. Students can choose which tools to enable
        and share saved agents with individuals or groups.
      </p>

      <h2 className={heading}>Long conversations and usage costs</h2>
      <p className="mb-6">
        I expanded local context windows to as many as 131,072 tokens and enabled
        automatic conversation compaction. On hosted models, I fixed a budgeting error
        that could leave only a few thousand tokens for input when a user requested a
        long reply.
      </p>
      <p>
        I built a live indicator for the $3 daily hosted-model budget. I corrected
        estimates for requests above 64,000 output tokens and fixed pricing for
        lower-cost model variants. Testing also exposed gaps in how simultaneous
        requests count toward the limit. Local models remain available without charge.
      </p>

      <h2 className={heading}>Upgrades and recovery</h2>
      <p className="mb-6">
        Before upgrading LibreChat, I backed up the databases, user files, and deployment
        configuration, then restored the databases in isolated containers. During the
        migration, I resolved a MongoDB unique-index failure by removing 27 stale
        duplicates while preserving completed messages. I migrated four private agents
        to the new permissions system and checked attachment handling across 3,712 cases.
      </p>
      <p>
        I deployed the LibreChat Admin Panel as a separate Docker Compose project.
        I verified its health and reached the Microsoft sign-in page without changing
        the eight running LibreChat containers. End-to-end sign-in still needs
        verification on the campus network.
      </p>

      <p className="my-9">
        <Link href="/sysadmin">My systems administration work at Earlham</Link>
      </p>
      <div className="my-9">
        <Link href="/#librechat">Back to LibreChat overview</Link>
      </div>
    </>
  );
}
