import { title, heading, meta } from "../styles";
import { LanceAffiliation } from "../components/LanceAffiliation";
import { Link } from "../components/Link";
import { ResultsTable } from "../components/ResultsTable";
import enzyme from "../assets/carbonic-anhydrase.webp";
import pocket from "../assets/active-site.webp";
import organization from "../assets/lance-organization.webp";
import architecture from "../assets/lance-full.webp";

export function LancePage() {
  return (
    <>
      <Link href="/#lance">Back to the LANCE overview</Link>
      <h1 className={title}>
        <span className="whitespace-nowrap">LANCE-7R:</span> learning enzyme kinetics
      </h1>
      <LanceAffiliation />
      <p className={meta}>
        I’m revising this manuscript with Professor Jeffery B. Klauda and PhD student Kinjal Mondal.
      </p>
      <p className="mb-6">
        How fast can an enzyme catalyze a reaction, and how strongly can a molecule
        inhibit it? I built <strong>LANCE-7R</strong> to predict turnover (<i>k</i><sub>cat</sub>),
        the Michaelis constant (<i>K</i><sub>m</sub>), and the inhibition constant
        (<i>K</i><sub>i</sub>) from a shared latent representation of proteins and molecules.
      </p>
      <p className="mb-6">
        On 1,193 held-out inhibition measurements, LANCE-7R reduced mean absolute
        error on the log₁₀ scale by <strong className="font-semibold">8.9%</strong> compared with
        our retrained version of{" "}
        <Link newTab href="https://www.nature.com/articles/s41467-025-57215-9">CatPred</Link>,
        a model published in Nature Communications in 2025. I then tested which training objectives contributed
        to accuracy and how much the model relied on enzymes it had seen in other tasks.
      </p>
      <nav aria-label="Research sections" className="my-8 flex flex-wrap gap-x-7 gap-y-3">
        <Link href="#structure">Enzyme structure</Link>
        <Link href="#benchmark">Benchmark results</Link>
        <Link href="#ablation-study">Loss ablation</Link>
        <Link href="#audit">Training audit</Link>
        <Link href="#delta">Delta experiments</Link>
      </nav>
      <section id="structure">
        <h2 className={heading}>How carbonic anhydrase binds CO₂</h2>
        <p>
          Human carbonic anhydrase II catalyzes the hydration of carbon dioxide.
          All 260 residues in the CatPred-DB sequence for this example match the
          deposited sequence of chain A in{" "}
          <Link newTab href="https://www.rcsb.org/structure/3D92">PDB 3D92</Link>.
        </p>
        <figure className="my-8">
          <div className="grid mix-blend-multiply grid-cols-[1.2fr_1fr] items-center gap-3 sm:gap-10">
            <Link href={enzyme}>
              <img src={enzyme} width="960" height="960" loading="lazy" decoding="async"
                alt="Ribbon structure of human carbonic anhydrase II with CO₂ and zinc in the active site" />
            </Link>
            <Link href={pocket}>
              <img src={pocket} width="800" height="800" loading="lazy" decoding="async"
                alt="Active site with carbon dioxide, zinc, a water oxygen, and three histidine side chains" />
            </Link>
          </div>
          <figcaption className={meta}>
            These PyMOL views use the 1.10 Å X-ray structure reported by{" "}
            <Link newTab href="https://doi.org/10.1074/jbc.M805353200">Domsic et al.</Link>{" "}
            The red and black spheres show CO₂. The gold sphere marks zinc, coordinated by
            three histidines and a water oxygen shown in pink.
          </figcaption>
        </figure>
        <p className="mb-6">
          Record 10097 in the <Link newTab href="https://zenodo.org/records/14775076">CatPred-DB</Link>{" "}
          turnover training split (UniProt P00918) reports <i>k</i><sub>cat</sub> = 10⁶ s⁻¹ at 25 °C
          and pH 7.5. The dataset encodes CO₂ and H₂O as reactants and carbonic
          acid (H₂CO₃) as the product. The crystal captures the substrate-bound state.
        </p>
        <p>
          The crystal structure is a visual reference. LANCE-7R uses
          sequence embeddings and molecular graphs at inference. During training,
          the reaction JEPA objective uses the product as a target in latent space.
        </p>
      </section>
      <h2 className={heading}>One model, three predictions</h2>
      <figure className="my-9">
        <Link href={organization}>
          <img
            src={organization}
            width="1600"
            height="583"
            loading="lazy"
            alt="Architectural organization: CatPred trains three separate task models; LANCE-7R shares protein and molecule representations, latent actions, and three prediction heads."
          />
        </Link>
        <figcaption className={meta}>
          Architectural organization: CatPred and LANCE-7R. Select to view
          it full size.
        </figcaption>
      </figure>
      <h2 id="model" className={heading}>From protein sequences and SMILES to shared features</h2>
      <ul className="mb-6 list-disc space-y-4 pl-6">
        <li>
          <strong>Frozen ESM++ protein features.</strong> I cache residue embeddings
          from the <strong>600M-parameter ESM Cambrian model</strong> through ESM++. Each residue has
          <strong> 1,152 features, projected to 512 dimensions</strong> in the learned backbone.
          The protein language model stays frozen, so training reuses its features
          without backpropagating through 600M parameters.
        </li>
        <li>
          <strong>RDKit graphs and a D-MPNN.</strong> RDKit converts molecular SMILES
          into atom-bond graphs. I adapted CatPred's directed message-passing encoder
          to produce 300-dimensional atom states, then project them to 512 dimensions.
          Reactants, substrates, inhibitors, and training-only products share the
          same encoder weights.
        </li>
        <li>
          <strong>Early molecule-conditioned cross-attention.</strong> Four query tokens
          derived from the molecule attend to enzyme residues through <strong>8 attention
          heads</strong>. A learned task gate controls how much this interaction changes the
          global enzyme representation, before the kinetic prediction heads.
        </li>
      </ul>
      <h2 className={heading}>Two JEPA objectives, shared latent actions</h2>
      <p className="mb-6">
        <strong>Joint-Embedding Predictive Architecture (JEPA)-style learning</strong>{" "}
        guides two latent routes with different roles.
        Two shared <strong>64-dimensional action vectors</strong> combine enzyme-interface and
        molecule features. A shared residual adapter uses task embeddings to adjust
        the actions for each endpoint, then projects them to update separate binding
        and catalytic representations:
      </p>
      <ul className="mb-6 list-disc space-y-2 pl-6">
        <li>
          <strong>Reaction JEPA</strong> predicts a latent displacement from a
          stop-gradient reactant anchor toward a stop-gradient product target.
          Smooth-L1 and in-batch contrastive losses supervise the predicted state
          and displacement. Products supply training targets, not inference inputs;
          rows without products still receive kinetic supervision.
        </li>
        <li>
          <strong>Binding JEPA</strong> trains on Michaelis and inhibition examples
          using a stop-gradient target formed from the molecule and enzyme-interface
          states. It provides product-free self-consistency supervision, rather than
          a measured enzyme-ligand complex or an experimentally validated binding state.
        </li>
      </ul>
      <p className="mb-6">
        <strong>SIGReg-style regularization</strong> matches randomly projected
        representation distributions to a standard Gaussian to discourage collapse.
        A separate squared-cosine penalty discourages the two action vectors from
        becoming copies.
      </p>
      <h2 className={heading}>Training the predictor</h2>
      <p className="mb-6">
        The <strong>22.53M-parameter Python/PyTorch backbone</strong> uses
        <strong> CUDA BF16 mixed precision</strong>. That parameter count excludes
        the frozen 600M protein feature extractor. Three <strong>heteroscedastic
        regression heads</strong> predict a mean and log variance using
        <strong> beta-weighted Gaussian negative log likelihood</strong>.
        Temperature and pH enter with missing-value flags, so an absent measurement
        is distinguishable from zero.
      </p>
      <ul className="mb-6 list-disc space-y-4 pl-6">
        <li><strong>Task-balanced batches of 256:</strong> approximately 86 turnover,
          85 Michaelis, and 85 inhibition examples per batch.</li>
        <li><strong>AdamW and gradient clipping:</strong> a 3-epoch learning-rate
          warm-up, up to 150 epochs, and early-stopping patience of 20.</li>
        <li><strong>Two-stage fitting:</strong> train the shared backbone first, then
          freeze it and fit the 406-parameter retriever for 20 epochs.</li>
        <li><strong>10-member ensemble:</strong> reported predictions average
          independently trained seed models, each sharing its encoders across all 3 tasks.</li>
      </ul>
      <h2 className={heading}>A 406-parameter memory correction</h2>
      <p className="mb-6">
        LANCE-7R freezes the backbone and fits a small retrieval module. An eligible
        exact-reactant match gates whether memory can adjust <i>k</i>
        <sub>cat</sub> predictions while leaving <i>K</i>
        <sub>m</sub> and <i>K</i>
        <sub>i</sub> unchanged. Without an eligible exact match, the original neural
        prediction is preserved.
      </p>
      <p className="mb-6">
        A <strong>learned diagonal metric</strong> ranks 64-dimensional protein keys by cosine
        similarity, after <strong>excluding the query's target-specific 99% sequence cluster</strong>.
        A temperature-weighted average of <strong>up to 8 eligible labels</strong> and a bounded
        residual MLP form the correction. The residual also receives approximate
        different-reactant neighbor statistics: exact matching controls eligibility,
        but the correction is not based exclusively on exact-match neighbors.
      </p>
      <figure className="my-9">
        <Link href={architecture}>
          <img
            src={architecture}
            width="1800"
            height="890"
            loading="lazy"
            alt="Full LANCE-7R architecture: sequence and molecule encoders feed cross-attention and shared binding and catalytic actions; dashed JEPA targets are training-only. An exact-reactant label memory corrects only the kcat output."
          />
        </Link>
        <figcaption className={meta}>
          Full LANCE-7R architecture. Dashed paths are training-only supervision; the
          upper band is the kcat memory correction.
        </figcaption>
      </figure>
      <h2 id="benchmark" className={heading}>LANCE-7R vs. CatPred</h2>
      <p className="mb-6">
        We retrained{" "}
        <Link newTab href="https://www.nature.com/articles/s41467-025-57215-9">CatPred</Link>{" "}
        v1.0.0 on the same CatPred-DB split
        using ten independent runs per task and evaluated both systems on exactly matched rows.
      </p>
      <p className="mb-6">
        LANCE-7R has favorable point estimates in{" "}
        <strong className="font-semibold">18 of 18</strong> Heldout/OOD99
        comparisons and{" "}
        <strong className="font-semibold">41 of 48</strong> comparisons
        across all supplied Heldout and sequence-OOD cohorts.
      </p>
      <p className="mb-6">
        On the 348-row turnover OOD99 cohort, <strong>R² rose from 0.323 to
        0.395</strong> and mean absolute error (MAE) fell from 1.024 to 0.979.
        For inhibition, R² rose from 0.633 to 0.674 and MAE fell from 0.865 to
        0.788. Predicting inhibition constants could help prioritize compounds for
        experimental evaluation. Prospective screening remains untested.
      </p>
      <p className={meta}>
        I used Heldout and OOD99 scores during development. These comparisons
        measure the complete systems on a development benchmark. The out-of-distribution
        (OOD) cohorts exclude sequence clusters at the indicated identity threshold
        for each task separately.
      </p>
      <ResultsTable />
      <p className={meta}>
        CatPred: mean of ten outer ensembles. LANCE-7R: one
        selected ten-member ensemble. R² and MAE use log₁₀ targets;
        P1mag (within 10x) is the percentage with absolute log₁₀ error below
        1. OOD labels are the supplied target-specific sequence-identity
        cohorts; Km and Ki have no supplied OOD20 rows. Counts summarize metric directions
        across nested cohorts, not statistical significance.
      </p>
      <section id="ablation-study">
        <h2 className={heading}>Which objectives improved prediction?</h2>
        <p className="mb-6">
          For the manuscript revision, I trained four variants with the two JEPA
          loss families switched on or off together and SIGReg switched on or off
          independently. I averaged predictions across ten seeds per condition. All four variants
          retained the binding and reaction pathways and the remaining auxiliary losses.
        </p>
        <p className="mb-6">
          With SIGReg active, removing both JEPA losses changed <strong>OOD40
          backbone R²</strong> by different amounts across tasks.
        </p>
        <dl className="mb-6 divide-y divide-rule border-y border-rule tabular-nums">
          {[
            ["Turnover", "+0.0149"],
            ["Michaelis constant", "−0.0191"],
            ["Inhibition constant", "+0.0108"],
          ].map(([target, change]) => (
            <div key={target} className="flex justify-between gap-2 py-2">
              <dt>{target}</dt>
              <dd className="font-medium">{change}</dd>
            </div>
          ))}
        </dl>
        <p className="mb-6">
          Only the Michaelis constant benefited from retaining JEPA in this comparison.
          These estimates isolate the combined training losses before retrieval.
          Testing the contribution of each pathway requires a separate experiment.
        </p>
      </section>
      <section id="audit">
        <h2 className={heading}>When is an enzyme unseen?</h2>
        <p className="mb-6">
          An enzyme can be absent from turnover training yet appear in a binding
          example. I audited <strong>ten backbone and ten retrieval runs</strong>
          against the archive and confirmed that historical validation rows were
          part of the training data. I treated those rows as diagnostics.
        </p>
        <p className="mb-6">
          Holding the full model’s backbone fixed, I measured the change in
          turnover R² after adding retrieval. Excluding 99% sequence clusters
          from turnover training left <strong>348 records</strong> and a gain of
          <strong> 0.0332</strong>. Extending the exclusion across all three tasks
          left <strong>62 records</strong> and a gain of <strong>0.0020</strong>.
        </p>
        <p className="mb-6">
          Both uncertainty intervals included zero. The stricter filter also
          changed the cohort, so the comparison leaves the benefit for genuinely
          unseen enzymes unresolved. I traced a separate OOD20 scoring discrepancy
          to inconsistent cluster identifiers across the supplied split files.
          The table uses the archived OOD20 split.
        </p>
      </section>
      <section id="delta">
        <h2 className={heading}>Can the model distinguish two enzymes that make the same product?</h2>
        <p className="mb-6">
          Two enzymes can catalyze the same reaction at different rates. When
          their products coincide in a batch, the original reverse contrastive
          loss penalizes differences in their product-match scores. I replayed
          the first epoch across ten seeds and found that <strong>109,493 of
          211,036 valid product draws</strong> shared a product with another row.
        </p>
        <p className="mb-6">
          I implemented a <strong>duplicate-aware contrastive loss</strong> that
          accepts every matching product and preserves the original cross-entropy
          for unique products. I also introduced five epochs of JEPA pretraining
          without kinetic labels. A separate development comparison interleaves
          the same updates to isolate the effect of training order.
        </p>
        <p className="mb-6">
          I measure how accurately the model predicts the difference in log₁₀
          turnover between enzymes for the same recorded reaction. Each reaction
          carries equal weight, so reactions with many measured enzymes cannot
          dominate the score.
        </p>
        <h3 className="mt-10 mb-6 text-2xl font-medium tracking-tight sm:text-3xl">Reproducibility on NCSA Delta</h3>
        <p className="mb-6">
          I rebuilt the frozen ESM++ cache for <strong>12,897 sequences</strong>
          and resolved a BF16 discrepancy detected on an NVIDIA A40. All four
          checks on experimental data passed. The full study pairs ten seeds across three
          training configurations, each with 150 kinetic epochs and 20 retrieval epochs.
        </p>
        <p className={meta}>
          <strong>December 25, 2026.</strong> The original and duplicate-aware
          joint runs finished for seed zero. I verified checkpoint hashes and
          matched batch draws and learning rates across all 150 kinetic epochs.
          The JEPA-first run and four development runs were queued. The effect
          on held-out accuracy remains open.
        </p>
      </section>
      <div className="my-9">
        <Link href="/#lance">Back to the LANCE overview</Link>
      </div>
    </>
  );
}
